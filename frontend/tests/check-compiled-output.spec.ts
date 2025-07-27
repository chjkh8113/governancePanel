import { test } from '@playwright/test'

test('Check compiled JavaScript output', async ({ page }) => {
  // Enable console logging
  page.on('console', msg => {
    if (msg.type() === 'log') {
      console.log('Browser console:', msg.text())
    }
  })
  
  // Navigate and inject debugging code
  await page.goto('http://localhost:3009')
  
  // Add a script to check if the Sidebar component has dashboard button
  const result = await page.evaluate(() => {
    // Try to find the React component
    const sidebarElement = document.querySelector('aside')
    if (!sidebarElement) return 'No sidebar element found'
    
    // Check React fiber
    const reactFiberKey = Object.keys(sidebarElement).find(key => key.startsWith('__react'))
    if (!reactFiberKey) return 'No React fiber found'
    
    // Log some debug info
    console.log('Sidebar element found')
    console.log('React fiber key:', reactFiberKey)
    
    // Check if LayoutDashboard is imported
    return new Promise(resolve => {
      // Wait a bit for any lazy loading
      setTimeout(() => {
        const navHTML = document.querySelector('nav')?.innerHTML || ''
        const hasDashboardButton = navHTML.includes('Dashboard') || navHTML.includes('داشبورد')
        const hasBlueButton = navHTML.includes('bg-blue-600')
        const hasPx2Pb2 = navHTML.includes('px-2 pb-2')
        
        resolve({
          hasDashboardButton,
          hasBlueButton,
          hasPx2Pb2,
          navLength: navHTML.length,
          first500Chars: navHTML.substring(0, 500)
        })
      }, 1000)
    })
  })
  
  console.log('Evaluation result:', result)
  
  // Also check the network tab for the Sidebar.tsx file
  const responses = []
  page.on('response', response => {
    const url = response.url()
    if (url.includes('Sidebar')) {
      responses.push({
        url,
        status: response.status()
      })
    }
  })
  
  // Reload to capture network
  await page.reload()
  await page.waitForTimeout(2000)
  
  console.log('Sidebar-related network responses:', responses)
})