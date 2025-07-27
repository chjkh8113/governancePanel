import { test, expect } from '@playwright/test'

test('Dashboard button in both languages', async ({ page }) => {
  // Go to homepage
  await page.goto('http://localhost:3009')
  await page.waitForLoadState('networkidle')
  
  // Open sidebar on mobile
  const menuButton = await page.$('[aria-label="Toggle menu"]')
  if (menuButton) {
    await menuButton.click()
    await page.waitForTimeout(500)
  }
  
  // Check in Persian (default)
  let dashboardButton = await page.$('button:has-text("داشبورد")')
  console.log('Persian dashboard button found:', !!dashboardButton)
  
  if (dashboardButton) {
    const persianText = await dashboardButton.textContent()
    console.log('Persian button text:', persianText)
  }
  
  // Try to find language switch button
  const langButtons = await page.$$eval('button', buttons => 
    buttons.map(btn => btn.textContent?.trim()).filter(text => text === 'FA' || text === 'EN')
  )
  console.log('Language buttons found:', langButtons)
  
  // Look for language switch in header
  const headerButtons = await page.$$eval('header button', buttons => 
    buttons.map(btn => ({
      text: btn.textContent?.trim(),
      classes: btn.className
    }))
  )
  console.log('Header buttons:', headerButtons)
  
  // Take screenshot to see current state
  await page.screenshot({ 
    path: 'tests/dashboard-button-current-state.png',
    fullPage: true
  })
  
  // Try clicking EN button if found
  const enButton = await page.$('button:has-text("EN")')
  if (enButton) {
    console.log('Clicking EN button')
    await enButton.click()
    await page.waitForTimeout(1000)
    
    // Check for English dashboard button
    dashboardButton = await page.$('button:has-text("Dashboard")')
    console.log('English dashboard button found after switch:', !!dashboardButton)
  } else {
    console.log('EN button not found')
  }
  
  // Final verification
  const finalButton = await page.$('button.bg-blue-600')
  if (finalButton) {
    const buttonText = await finalButton.textContent()
    console.log('Blue button text:', buttonText)
    expect(buttonText).toMatch(/Dashboard|داشبورد/)
  }
})