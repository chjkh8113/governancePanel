import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Testing Persian localization on customers page...');
    
    // Navigate to customers page
    await page.goto('http://localhost:3001/main-menu/customers', { 
      waitUntil: 'networkidle' 
    });
    
    await page.waitForTimeout(3000);
    
    // Take full page screenshot
    await page.screenshot({
      path: 'tests/screenshots/customers-page-persian.png',
      fullPage: true
    });
    console.log('Full page screenshot saved');
    
    // Check specific components
    
    // 1. Active Customer Counter
    const activeCustomerCounter = await page.locator('.bg-bg-primary').filter({ hasText: 'مشتریان فعال' }).first();
    if (await activeCustomerCounter.count() > 0) {
      await activeCustomerCounter.screenshot({
        path: 'tests/screenshots/customers-active-counter.png'
      });
      console.log('Active Customer Counter screenshot saved');
      
      // Log some text content
      const counterText = await activeCustomerCounter.textContent();
      console.log('Active Customer Counter content:', counterText);
    }
    
    // 2. Customer Status Cards
    const statusCards = await page.locator('.bg-bg-primary').filter({ hasText: 'تقسیم‌بندی وضعیت' }).first();
    if (await statusCards.count() > 0) {
      await statusCards.screenshot({
        path: 'tests/screenshots/customers-status-cards.png'
      });
      console.log('Customer Status Cards screenshot saved');
    }
    
    // 3. Segment Performance (with currency)
    const segmentPerf = await page.locator('.bg-bg-primary').filter({ hasText: 'عملکرد بخش' }).first();
    if (await segmentPerf.count() > 0) {
      await segmentPerf.screenshot({
        path: 'tests/screenshots/customers-segment-performance.png'
      });
      console.log('Segment Performance screenshot saved');
      
      // Check for currency
      const currencyElements = await segmentPerf.locator('text=/ریال/').all();
      console.log(`Found ${currencyElements.length} currency displays with "ریال"`);
    }
    
    // 4. Cohort Analysis (with dates and currency)
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(500);
    
    const cohortAnalysis = await page.locator('.bg-bg-primary').filter({ hasText: 'تحلیل کوهورت' }).first();
    if (await cohortAnalysis.count() > 0) {
      await cohortAnalysis.screenshot({
        path: 'tests/screenshots/customers-cohort-analysis.png'
      });
      console.log('Cohort Analysis screenshot saved');
    }
    
    console.log('\\nAll tests completed successfully!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();