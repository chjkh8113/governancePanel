import { test, expect } from '@playwright/test'

test.describe('Map Evaluation', () => {
  test('Capture current map state for evaluation', async ({ page }) => {
    // Navigate to home page
    await page.goto('http://localhost:3007/home')
    
    // Wait for page to load completely
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(3000) // Give time for components to render
    
    // Take full page screenshot
    await page.screenshot({ 
      path: 'frontend/tests/home-page-evaluation.png', 
      fullPage: true 
    })
    
    // Look for the map component specifically
    const mapComponents = page.locator('text=نقشه موقعیت وظایف, text=Task Locations Map')
    const mapCount = await mapComponents.count()
    console.log(`Found ${mapCount} map components`)
    
    if (mapCount > 0) {
      // Take screenshot of map component
      const mapComponent = mapComponents.first().locator('..')
      await mapComponent.screenshot({ 
        path: 'frontend/tests/map-component-current.png' 
      })
      
      // Check if it's the Iran map (Persian) or world map (English)
      const hasIranCities = await page.locator('text=تهران').count() > 0
      const hasWorldLocations = await page.locator('text=New York').count() > 0
      
      console.log(`Iran cities visible: ${hasIranCities}`)
      console.log(`World locations visible: ${hasWorldLocations}`)
      
      // Check SVG presence
      const svgCount = await mapComponent.locator('svg').count()
      console.log(`SVG elements found: ${svgCount}`)
      
      if (svgCount > 0) {
        // Check SVG structure
        const pathCount = await mapComponent.locator('svg path').count()
        const circleCount = await mapComponent.locator('svg circle').count()
        const textCount = await mapComponent.locator('svg text').count()
        
        console.log(`SVG paths: ${pathCount}, circles: ${circleCount}, text elements: ${textCount}`)
      }
    }
    
    // Also check the staff names
    const staffNames = await page.locator('text=علی احمدی, text=زهرا محمدی, text=رضا محمدی').count()
    console.log(`Persian staff names found: ${staffNames}`)
  })
  
  test('Take detailed component screenshots', async ({ page }) => {
    await page.goto('http://localhost:3007/home')
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(3000)
    
    // Screenshot each major component
    const components = [
      'نقشه موقعیت وظایف',
      'لیست نیازمند اقدام',
      'نمای کلی وظایف',
      'نمودار ورود کارمندان',
      'لیست کارمندان'
    ]
    
    for (let i = 0; i < components.length; i++) {
      const component = page.locator(`text=${components[i]}`).locator('..')
      const isVisible = await component.isVisible().catch(() => false)
      
      if (isVisible) {
        await component.screenshot({ 
          path: `frontend/tests/component-${i + 1}-${components[i].replace(/\s+/g, '-')}.png` 
        })
        console.log(`Screenshot taken for: ${components[i]}`)
      } else {
        console.log(`Component not visible: ${components[i]}`)
      }
    }
  })
})