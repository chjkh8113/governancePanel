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
    
    // Scroll to the chart section
    await page.evaluate(() => window.scrollBy(0, 800));
    await page.waitForTimeout(1000);
    
    // Find the chart
    const chartContainer = await page.locator('.recharts-wrapper').first().locator('..').locator('..');
    
    if (await chartContainer.count() > 0) {
      console.log('Taking chart screenshot with new margins...');
      await chartContainer.screenshot({
        path: 'tests/screenshots/chart-with-fixed-margins.png'
      });
      
      // Get specific chart dimensions
      const chartBox = await chartContainer.boundingBox();
      console.log('Chart dimensions:', chartBox);
      
      // Check Y-axis labels
      const yAxisLabels = await page.locator('.recharts-yAxis .recharts-text').all();
      console.log(`\nY-axis labels (${yAxisLabels.length} found):`);
      
      for (let i = 0; i < yAxisLabels.length; i++) {
        const text = await yAxisLabels[i].textContent();
        const box = await yAxisLabels[i].boundingBox();
        console.log(`Label ${i}: "${text}" at x:${box?.x}, width:${box?.width}`);
      }
      
      // Check if there's visual overlap
      const chartArea = await page.locator('.recharts-cartesian-grid').first();
      const chartAreaBox = await chartArea.boundingBox();
      console.log('\nChart area starts at x:', chartAreaBox?.x);
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();