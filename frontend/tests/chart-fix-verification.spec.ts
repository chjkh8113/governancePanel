import { test, expect } from '@playwright/test'

test.describe('Employee Entry Chart Fix Verification', () => {
  test('Should display actual chart instead of placeholder text', async ({ page }) => {
    // Navigate to home page
    await page.goto('http://localhost:3008/home')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    await page.waitForSelector('h1', { timeout: 10000 })
    
    // Switch to Persian to see Persian chart
    const languageButton = page.locator('button:has-text("English"), button:has-text("Persian")')
    await languageButton.click()
    await page.locator('text=فارسی').click()
    await page.waitForTimeout(2000)
    
    // Find the Employee Entry Chart component
    const chartComponent = page.locator('text=نمودار ورود کارمندان').locator('..')
    await expect(chartComponent).toBeVisible()
    
    // Take screenshot of the chart component
    await chartComponent.screenshot({ path: 'frontend/tests/employee-chart-fixed.png' })
    
    // Verify SVG chart elements are present
    const svgElement = chartComponent.locator('svg')
    await expect(svgElement).toBeVisible()
    
    // Check for chart bars (rectangles)
    const chartBars = svgElement.locator('rect')
    const barCount = await chartBars.count()
    console.log(`Chart bars found: ${barCount}`)
    expect(barCount).toBeGreaterThan(0)
    
    // Check for legend elements
    await expect(svgElement.locator('text=ورود')).toBeVisible()
    await expect(svgElement.locator('text=خروج')).toBeVisible()
    
    // Check for month labels in Persian
    await expect(svgElement.locator('text=فرو')).toBeVisible() // Short form of Farvardin
    
    // Verify no placeholder text is shown
    const placeholderText = chartComponent.locator('text=معیارهای عملکرد تیم')
    const hasPlaceholder = await placeholderText.isVisible().catch(() => false)
    expect(hasPlaceholder).toBe(false)
    
    // Take full page screenshot for comparison
    await page.screenshot({ 
      path: 'frontend/tests/home-page-with-fixed-chart.png', 
      fullPage: true 
    })
    
    console.log('Chart fix verification completed successfully!')
  })
  
  test('Should display chart in English mode too', async ({ page }) => {
    await page.goto('http://localhost:3008/home')
    await page.waitForLoadState('networkidle')
    await page.waitForSelector('h1', { timeout: 10000 })
    
    // Ensure English mode
    const languageButton = page.locator('button:has-text("English"), button:has-text("Persian")')
    const buttonText = await languageButton.textContent()
    if (buttonText?.includes('Persian')) {
      await languageButton.click()
      await page.locator('text=English').click()
      await page.waitForTimeout(1000)
    }
    
    // Find the Employee Entry Chart component
    const chartComponent = page.locator('text=Employee Entry Chart').locator('..')
    await expect(chartComponent).toBeVisible()
    
    // Take screenshot
    await chartComponent.screenshot({ path: 'frontend/tests/employee-chart-english.png' })
    
    // Verify chart elements
    const svgElement = chartComponent.locator('svg')
    await expect(svgElement).toBeVisible()
    
    // Check legend in English
    await expect(svgElement.locator('text=Entries')).toBeVisible()
    await expect(svgElement.locator('text=Exits')).toBeVisible()
  })
})