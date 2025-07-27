import { test } from '@playwright/test'

test('Debug sidebar structure', async ({ page }) => {
  await page.goto('http://localhost:3009')
  await page.waitForLoadState('networkidle')
  
  // Open sidebar on mobile
  const menuButton = await page.$('[aria-label="Toggle menu"]')
  if (menuButton) {
    await menuButton.click()
    await page.waitForTimeout(500)
  }
  
  // Get the full nav structure
  const navStructure = await page.evaluate(() => {
    const nav = document.querySelector('nav')
    if (!nav) return 'No nav found'
    
    // Get the first child of nav
    const firstChild = nav.firstElementChild
    if (!firstChild) return 'Nav has no children'
    
    // Check the structure
    const structure = {
      navClassName: nav.className,
      firstChildTag: firstChild.tagName,
      firstChildClass: firstChild.className,
      firstChildHTML: firstChild.innerHTML.substring(0, 200),
      childrenCount: firstChild.children.length
    }
    
    // Check first few children of the space-y-0.5 div
    if (firstChild.children.length > 0) {
      structure.firstGrandchildTag = firstChild.children[0].tagName
      structure.firstGrandchildClass = firstChild.children[0].className
      structure.firstGrandchildHTML = firstChild.children[0].innerHTML.substring(0, 100)
    }
    
    return structure
  })
  
  console.log('Nav structure:', JSON.stringify(navStructure, null, 2))
  
  // Also check for any divs with px-2 pb-2 class
  const dashboardContainer = await page.$('div.px-2.pb-2')
  console.log('Dashboard container found:', !!dashboardContainer)
  
  if (dashboardContainer) {
    const containerHTML = await dashboardContainer.innerHTML()
    console.log('Dashboard container HTML:', containerHTML.substring(0, 200))
  }
  
  // Check if there's any button with bg-blue-600
  const blueButton = await page.$('button.bg-blue-600')
  console.log('Blue button found:', !!blueButton)
  
  // Get all direct children of the space-y-0.5 div
  const children = await page.$$eval('nav > div.space-y-0\\.5 > *', elements => 
    elements.map(el => ({
      tag: el.tagName,
      class: el.className,
      text: el.textContent?.substring(0, 50)
    }))
  )
  console.log('Direct children of space-y-0.5:', children)
})