import { test, expect } from '@playwright/test'

test.describe('Scroll Header Animation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000')
    await page.waitForLoadState('networkidle')
  })

  test('header should be visible on page load', async ({ page }) => {
    const header = page.locator('header')
    await expect(header).toBeVisible()
    
    // Check that header has no transform initially
    const transform = await header.evaluate(el => 
      window.getComputedStyle(el).transform
    )
    expect(transform).toBe('none')
  })

  test('header should hide when scrolling down', async ({ page }) => {
    const header = page.locator('header')
    
    // Ensure we have enough content to scroll
    await page.evaluate(() => {
      document.body.style.minHeight = '200vh'
    })
    
    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 200))
    await page.waitForTimeout(400) // Wait for animation
    
    // Check header is translated up
    const transform = await header.evaluate(el => 
      window.getComputedStyle(el).transform
    )
    expect(transform).toContain('matrix')
  })

  test('header should show when scrolling up', async ({ page }) => {
    const header = page.locator('header')
    
    // Ensure we have enough content to scroll
    await page.evaluate(() => {
      document.body.style.minHeight = '200vh'
    })
    
    // First scroll down
    await page.evaluate(() => window.scrollTo(0, 200))
    await page.waitForTimeout(400)
    
    // Then scroll up
    await page.evaluate(() => window.scrollTo(0, 150))
    await page.waitForTimeout(400)
    
    // Header should be visible again
    const transform = await header.evaluate(el => 
      window.getComputedStyle(el).transform
    )
    expect(transform).toBe('none')
  })

  test('header should remain visible when at top of page', async ({ page }) => {
    const header = page.locator('header')
    
    // Ensure we have enough content to scroll
    await page.evaluate(() => {
      document.body.style.minHeight = '200vh'
    })
    
    // Scroll down a bit but stay under 50px
    await page.evaluate(() => window.scrollTo(0, 30))
    await page.waitForTimeout(400)
    
    // Header should still be visible
    await expect(header).toBeVisible()
    const transform = await header.evaluate(el => 
      window.getComputedStyle(el).transform
    )
    expect(transform).toBe('none')
  })

  test('header transition should be smooth', async ({ page }) => {
    const header = page.locator('header')
    
    // Check transition property
    const transition = await header.evaluate(el => 
      window.getComputedStyle(el).transition
    )
    expect(transition).toContain('transform')
    expect(transition).toContain('300ms')
  })
})