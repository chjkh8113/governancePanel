import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  
  try {
    console.log('Navigating to Current Status page...');
    await page.goto('http://localhost:3001/main-menu/current-status', { 
      waitUntil: 'networkidle' 
    });
    await page.waitForTimeout(2000);
    
    // Scroll to find the chart
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(1000);
    
    // Look for TimeSeriesChart
    const chart = await page.locator('.recharts-wrapper').first();
    if (await chart.count() > 0) {
      console.log('Found chart, taking screenshot...');
      
      // Get the parent container of the chart
      const chartContainer = await chart.locator('..').locator('..');
      await chartContainer.screenshot({
        path: 'tests/screenshots/time-series-chart-persian.png'
      });
      
      // Look for Y-axis text
      const yAxisTexts = await page.locator('.recharts-yAxis .recharts-text').all();
      console.log(`Found ${yAxisTexts.length} Y-axis labels`);
      
      for (let i = 0; i < Math.min(3, yAxisTexts.length); i++) {
        const text = await yAxisTexts[i].textContent();
        console.log(`Y-axis label ${i}: ${text}`);
      }
      
      // Look for X-axis text (dates)
      const xAxisTexts = await page.locator('.recharts-xAxis .recharts-text').all();
      console.log(`\nFound ${xAxisTexts.length} X-axis labels`);
      
      for (let i = 0; i < Math.min(3, xAxisTexts.length); i++) {
        const text = await xAxisTexts[i].textContent();
        console.log(`X-axis label ${i}: ${text}`);
      }
    } else {
      console.log('Chart not found, taking full page screenshot...');
      await page.screenshot({
        path: 'tests/screenshots/full-page-for-chart.png',
        fullPage: true
      });
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();