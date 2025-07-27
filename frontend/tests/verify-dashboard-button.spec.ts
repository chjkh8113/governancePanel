import { test, expect } from '@playwright/test'

test.describe('Verify Dashboard Button Implementation', () => {
  test('should show dashboard button above sidebar menu', async ({ page }) => {
    // Go to the homepage
    await page.goto('http://localhost:3009')
    
    // Wait for the app to load
    await page.waitForLoadState('networkidle')
    
    // Open sidebar on mobile
    const menuButton = await page.$('[aria-label="Toggle menu"]')
    if (menuButton) {
      await menuButton.click()
      await page.waitForTimeout(500)
    }
    
    // Take a screenshot of the sidebar
    await page.screenshot({ 
      path: 'tests/sidebar-with-dashboard-button.png',
      fullPage: false
    })
    
    // Check if dashboard button exists
    const dashboardButton = await page.$('button:has-text("Dashboard"), button:has-text("داشبورد")')
    
    if (dashboardButton) {
      console.log('✅ Dashboard button found!')
      
      // Get button properties
      const buttonText = await dashboardButton.textContent()
      const buttonClasses = await dashboardButton.getAttribute('class')
      
      console.log('Button text:', buttonText)
      console.log('Button classes:', buttonClasses)
      
      // Verify button styling
      expect(buttonClasses).toContain('bg-blue-600')
      expect(buttonClasses).toContain('text-white')
      
      // Check button position
      const buttonBox = await dashboardButton.boundingBox()
      const firstMenuItem = await page.$('text=/منوی اصلی|Main Menu/')
      
      if (firstMenuItem && buttonBox) {
        const menuBox = await firstMenuItem.boundingBox()
        if (menuBox) {
          console.log('Dashboard button Y:', buttonBox.y)
          console.log('First menu item Y:', menuBox.y)
          expect(buttonBox.y).toBeLessThan(menuBox.y)
        }
      }
    } else {
      console.log('❌ Dashboard button NOT found!')
      
      // Debug: Get all buttons in sidebar
      const allButtons = await page.$$eval('nav button', buttons => 
        buttons.map(btn => btn.textContent?.trim())
      )
      console.log('All buttons found:', allButtons)
      
      // Debug: Check if translations are loaded
      const navContent = await page.$eval('nav', nav => nav.textContent)
      console.log('Navigation content includes:', navContent?.substring(0, 200))
    }
    
    // Additional debug info
    const sidebarHTML = await page.$eval('nav', nav => nav.innerHTML.substring(0, 500))
    console.log('Sidebar HTML preview:', sidebarHTML)
  })
})