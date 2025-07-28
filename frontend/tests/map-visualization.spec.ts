import { test, expect } from '@playwright/test'

test.describe('Map Visualization Tests', () => {
  test('Should display Iran map correctly in Persian mode', async ({ page }) => {
    // Navigate to home page
    await page.goto('http://localhost:3007/home')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    await page.waitForSelector('h1', { timeout: 10000 })
    
    // Switch to Persian language
    const languageButton = page.locator('button:has-text("English"), button:has-text("Persian")')
    await languageButton.click()
    await page.locator('text=فارسی').click()
    
    // Wait for language switch
    await page.waitForTimeout(1000)
    
    // Take screenshot of the map component
    const mapComponent = page.locator('text=نقشه موقعیت وظایف').locator('..')
    await expect(mapComponent).toBeVisible()
    
    // Take screenshot
    await mapComponent.screenshot({ path: 'frontend/tests/iran-map-persian.png' })
    
    // Check if SVG is present
    const svgElement = mapComponent.locator('svg')
    await expect(svgElement).toBeVisible()
    
    // Check if cities are displayed
    const cities = ['تهران', 'اصفهان', 'شیراز', 'مشهد', 'تبریز', 'کرج']
    for (const city of cities) {
      await expect(mapComponent.locator(`text=${city}`)).toBeVisible()
    }
    
    // Check total locations and tasks
    await expect(mapComponent.locator('text=مجموع موقعیت‌ها')).toBeVisible()
    await expect(mapComponent.locator('text=مجموع وظایف')).toBeVisible()
  })
  
  test('Should display world map placeholder in English mode', async ({ page }) => {
    // Navigate to home page
    await page.goto('http://localhost:3007/home')
    
    // Wait for page to load
    await page.waitForLoadState('networkidle')
    await page.waitForSelector('h1', { timeout: 10000 })
    
    // Ensure we're in English mode
    const languageButton = page.locator('button:has-text("English"), button:has-text("Persian")')
    const buttonText = await languageButton.textContent()
    if (buttonText?.includes('Persian')) {
      await languageButton.click()
      await page.locator('text=English').click()
      await page.waitForTimeout(1000)
    }
    
    // Take screenshot of the map component
    const mapComponent = page.locator('text=Task Locations Map').locator('..')
    await expect(mapComponent).toBeVisible()
    
    // Take screenshot
    await mapComponent.screenshot({ path: 'frontend/tests/world-map-english.png' })
    
    // Check if placeholder text is visible
    await expect(mapComponent.locator('text=Interactive Map View')).toBeVisible()
    await expect(mapComponent.locator('text=Task locations across regions')).toBeVisible()
    
    // Check locations
    const locations = ['New York', 'California', 'London', 'Tokyo']
    for (const location of locations) {
      await expect(mapComponent.locator(`text=${location}`)).toBeVisible()
    }
  })
  
  test('Map should have correct dimensions and styling', async ({ page }) => {
    await page.goto('http://localhost:3007/home')
    await page.waitForLoadState('networkidle')
    await page.waitForSelector('h1', { timeout: 10000 })
    
    // Switch to Persian to test the actual map
    const languageButton = page.locator('button:has-text("English"), button:has-text("Persian")')
    await languageButton.click()
    await page.locator('text=فارسی').click()
    await page.waitForTimeout(1000)
    
    const mapContainer = page.locator('text=نقشه موقعیت وظایف').locator('..').locator('.min-h-\\[200px\\]')
    
    // Check container dimensions
    const boundingBox = await mapContainer.boundingBox()
    expect(boundingBox).toBeTruthy()
    expect(boundingBox!.height).toBeGreaterThanOrEqual(200)
    
    // Take detailed screenshot
    await page.screenshot({ path: 'frontend/tests/full-page-with-map.png', fullPage: true })
    
    // Check SVG viewBox
    const svg = mapContainer.locator('svg')
    const viewBox = await svg.getAttribute('viewBox')
    expect(viewBox).toBe('0 0 800 600')
    
    // Check if map path is rendered
    const mapPath = svg.locator('path')
    await expect(mapPath).toBeVisible()
    
    // Check city markers
    const circles = svg.locator('circle')
    const circleCount = await circles.count()
    expect(circleCount).toBe(6) // 6 cities
    
    // Check colors of city markers
    const firstCircle = circles.first()
    const fillClass = await firstCircle.getAttribute('class')
    expect(fillClass).toMatch(/fill-(green|yellow)-500/)
  })
})