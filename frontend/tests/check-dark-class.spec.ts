import { test, expect } from '@playwright/test'

test('Check dark class application', async ({ page }) => {
  // Navigate to home page
  await page.goto('http://localhost:3007/home', { waitUntil: 'networkidle' })
  
  // Set dark theme in localStorage
  await page.evaluate(() => {
    localStorage.setItem('saas-dashboard-theme', 'dark')
  })
  
  // Reload to apply theme
  await page.reload({ waitUntil: 'networkidle' })
  
  // Check if dark class is applied to root
  const rootClasses = await page.evaluate(() => {
    return document.documentElement.className
  })
  
  console.log('Root element classes:', rootClasses)
  
  // Check computed styles
  const computedStyles = await page.evaluate(() => {
    const root = document.documentElement
    const styles = window.getComputedStyle(root)
    return {
      bgPrimary: styles.getPropertyValue('--color-bg-primary'),
      textPrimary: styles.getPropertyValue('--color-text-primary'),
      backgroundColor: styles.backgroundColor,
      color: styles.color
    }
  })
  
  console.log('Computed styles:', computedStyles)
  
  // Check a specific element's background
  const headerBg = await page.evaluate(() => {
    const header = document.querySelector('header')
    if (header) {
      const styles = window.getComputedStyle(header)
      return {
        backgroundColor: styles.backgroundColor,
        bgPrimaryClass: header.classList.contains('bg-bg-primary')
      }
    }
    return null
  })
  
  console.log('Header background:', headerBg)
})