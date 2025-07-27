import { test } from '@playwright/test'

test('debug logo rendering', async ({ page }) => {
  await page.goto('http://localhost:3009')
  await page.waitForLoadState('networkidle')
  
  // Get header HTML
  const headerHTML = await page.$eval('header', el => el.innerHTML)
  console.log('Header HTML:', headerHTML.substring(0, 500))
  
  // Check for CompanyLogo component
  const logoImg = await page.$('header img[alt="Company Logo"]')
  const logoButton = await page.$('header button:has-text("Company Dashboard")')
  
  console.log('Logo image found:', !!logoImg)
  console.log('Logo button found:', !!logoButton)
  
  if (logoImg) {
    const src = await logoImg.getAttribute('src')
    console.log('Logo src:', src?.substring(0, 100))
  }
  
  // Check for any images in header
  const allImages = await page.$$eval('header img', imgs => 
    imgs.map(img => ({
      src: img.src.substring(0, 50),
      alt: img.alt,
      className: img.className
    }))
  )
  console.log('All header images:', allImages)
  
  // Check for buttons with logo
  const logoParent = await page.$eval('header > div > div:first-child', el => ({
    tag: el.tagName,
    className: el.className,
    childCount: el.children.length,
    innerHTML: el.innerHTML.substring(0, 200)
  }))
  console.log('Logo parent element:', logoParent)
})