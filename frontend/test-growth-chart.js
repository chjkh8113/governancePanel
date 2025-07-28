import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Testing Growth Analysis Chart RTL fix...');
    await page.goto('http://localhost:3001/main-menu/current-status', { 
      waitUntil: 'networkidle' 
    });
    await page.waitForTimeout(2000);
    
    // Scroll to find Growth Analysis Chart
    let foundChart = false;
    const scrollPositions = [500, 800, 1200, 1600, 2000];
    
    for (const position of scrollPositions) {
      await page.evaluate((pos) => window.scrollTo(0, pos), position);
      await page.waitForTimeout(500);
      
      // Look for text containing "تحلیل رشد"
      const growthChartSection = await page.locator('text="تحلیل رشد"').first();
      
      if (await growthChartSection.count() > 0) {
        console.log(`Found Growth Analysis Chart at scroll position ${position}`);
        foundChart = true;
        
        // Get the parent container
        const chartContainer = await growthChartSection.locator('..').locator('..');
        
        // Take screenshot
        await chartContainer.screenshot({
          path: 'tests/screenshots/growth-analysis-chart-rtl.png'
        });
        
        // Check axis labels
        const yAxisTexts = await chartContainer.locator('.recharts-yAxis text').all();
        console.log(`\nY-axis labels (${yAxisTexts.length} found):`);
        
        for (let i = 0; i < Math.min(3, yAxisTexts.length); i++) {
          const text = await yAxisTexts[i].textContent();
          console.log(`Y-axis label ${i}: "${text}"`);
        }
        
        const xAxisTexts = await chartContainer.locator('.recharts-xAxis text').all();
        console.log(`\nX-axis labels (${xAxisTexts.length} found):`);
        
        for (let i = 0; i < Math.min(3, xAxisTexts.length); i++) {
          const text = await xAxisTexts[i].textContent();
          console.log(`X-axis label ${i}: "${text}"`);
        }
        
        break;
      }
    }
    
    if (!foundChart) {
      console.log('Growth Analysis Chart not found, taking full page screenshot...');
      await page.screenshot({
        path: 'tests/screenshots/full-page-search-growth.png',
        fullPage: true
      });
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();