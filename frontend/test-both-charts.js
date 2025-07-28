import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Checking both charts for RTL alignment...');
    await page.goto('http://localhost:3001/main-menu/current-status', { 
      waitUntil: 'networkidle' 
    });
    await page.waitForTimeout(2000);
    
    // First chart - TimeSeriesChart
    const timeSeriesChart = await page.locator('.recharts-wrapper').first();
    await timeSeriesChart.screenshot({
      path: 'tests/screenshots/timeseries-chart-current.png'
    });
    console.log('TimeSeriesChart screenshot saved');
    
    // Scroll to Growth Analysis Chart
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(500);
    
    // Second chart - GrowthAnalysisChart
    const growthChart = await page.locator('text="تحلیل رشد"').first().locator('../..').locator('.recharts-wrapper');
    await growthChart.screenshot({
      path: 'tests/screenshots/growth-chart-current.png'
    });
    console.log('GrowthAnalysisChart screenshot saved');
    
    // Check X-axis of TimeSeriesChart
    const timeSeriesXAxis = await timeSeriesChart.locator('.recharts-xAxis text').all();
    console.log(`\nTimeSeriesChart X-axis labels (${timeSeriesXAxis.length} found):`);
    for (let i = 0; i < Math.min(3, timeSeriesXAxis.length); i++) {
      const text = await timeSeriesXAxis[i].textContent();
      console.log(`Label ${i}: "${text}"`);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();