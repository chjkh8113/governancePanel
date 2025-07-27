const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  // Set viewport to standard desktop size
  await page.setViewportSize({ width: 1280, height: 800 });
  
  try {
    // Navigate to the services page
    await page.goto('http://localhost:3000/main-menu/services', { waitUntil: 'networkidle' });
    
    // Wait a bit for any dynamic content
    await page.waitForTimeout(2000);
    
    // Take screenshot
    await page.screenshot({ 
      path: 'services-screenshot.png',
      fullPage: true 
    });
    
    console.log('Screenshot saved as services-screenshot.png');
  } catch (error) {
    console.error('Error capturing screenshot:', error);
  } finally {
    await browser.close();
  }
})();