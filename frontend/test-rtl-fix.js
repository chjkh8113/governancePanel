import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Testing RTL alignment fix...');
    await page.goto('http://localhost:3001/main-menu/current-status', { 
      waitUntil: 'networkidle' 
    });
    await page.waitForTimeout(2000);
    
    // Scroll to chart area
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(1000);
    
    // Find charts
    const charts = await page.locator('.recharts-wrapper').all();
    console.log(`Found ${charts.length} charts`);
    
    if (charts.length > 0) {
      // Get Y-axis text elements
      const yAxisTexts = await page.locator('.recharts-yAxis text').all();
      console.log(`\nY-axis labels (${yAxisTexts.length} found):`);
      
      for (let i = 0; i < Math.min(5, yAxisTexts.length); i++) {
        const text = await yAxisTexts[i].textContent();
        const textAnchor = await yAxisTexts[i].getAttribute('text-anchor');
        const direction = await yAxisTexts[i].getAttribute('direction');
        const x = await yAxisTexts[i].getAttribute('x');
        
        console.log(`Label ${i}: "${text}"`);
        console.log(`  text-anchor: ${textAnchor}, direction: ${direction}, x: ${x}`);
      }
      
      // Take screenshot
      const firstChart = charts[0];
      const chartContainer = await firstChart.locator('..').locator('..').locator('..');
      await chartContainer.screenshot({
        path: 'tests/screenshots/chart-rtl-fixed.png'
      });
      
      console.log('\nScreenshot saved to: tests/screenshots/chart-rtl-fixed.png');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();