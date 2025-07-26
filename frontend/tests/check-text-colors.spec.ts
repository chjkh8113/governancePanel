import { test } from '@playwright/test'

test('Check actual text colors in dark mode', async ({ page }) => {
  // Navigate and set dark theme
  await page.goto('http://localhost:3007/home', { waitUntil: 'networkidle' })
  await page.evaluate(() => {
    localStorage.setItem('saas-dashboard-theme', 'dark')
  })
  await page.reload({ waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  
  // Check main heading colors
  const textColors = await page.evaluate(() => {
    const results = []
    
    // Check main dashboard title
    const h1 = document.querySelector('h1')
    if (h1) {
      const styles = window.getComputedStyle(h1)
      results.push({
        element: 'Dashboard Title',
        text: h1.textContent,
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        classes: h1.className
      })
    }
    
    // Check card titles
    const cardTitles = document.querySelectorAll('.bg-bg-primary h3')
    cardTitles.forEach((title, i) => {
      const styles = window.getComputedStyle(title)
      results.push({
        element: `Card Title ${i+1}`,
        text: title.textContent?.trim().substring(0, 30),
        color: styles.color,
        backgroundColor: styles.backgroundColor,
        classes: title.className
      })
    })
    
    // Check body text color
    const bodyStyles = window.getComputedStyle(document.body)
    results.push({
      element: 'Body',
      color: bodyStyles.color,
      backgroundColor: bodyStyles.backgroundColor
    })
    
    return results
  })
  
  console.log('Text Colors in Dark Mode:')
  textColors.forEach(item => {
    console.log(`\n${item.element}:`)
    console.log(`  Text: "${item.text || 'N/A'}"`)
    console.log(`  Color: ${item.color}`)
    console.log(`  Background: ${item.backgroundColor}`)
    if (item.classes) console.log(`  Classes: ${item.classes}`)
  })
})