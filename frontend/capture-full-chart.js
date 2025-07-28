import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Navigating to Current Status page...');
    await page.goto('http://localhost:3001/main-menu/current-status', { 
      waitUntil: 'networkidle' 
    });
    await page.waitForTimeout(3000);
    
    // Scroll to find charts
    const scrollPositions = [500, 800, 1200, 1600];
    
    for (const position of scrollPositions) {
      await page.evaluate((pos) => window.scrollTo(0, pos), position);
      await page.waitForTimeout(500);
      
      // Look for chart with Persian labels
      const charts = await page.locator('.recharts-wrapper').all();
      
      if (charts.length > 0) {
        console.log(`Found ${charts.length} charts at scroll position ${position}`);
        
        // Take screenshot of the first chart found
        const firstChart = charts[0];
        const chartContainer = await firstChart.locator('..').locator('..').locator('..');
        
        await chartContainer.screenshot({
          path: `tests/screenshots/chart-at-${position}.png`
        });
        
        // Check for Persian text
        const text = await chartContainer.textContent();
        if (text.includes('هزار') || text.includes('میلیون')) {
          console.log(`Found Persian chart at position ${position}`);
          break;
        }
      }
    }
    
    // Also take a full page screenshot
    await page.screenshot({
      path: 'tests/screenshots/full-page-current.png',
      fullPage: true
    });
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();