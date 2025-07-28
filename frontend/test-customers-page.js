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
    
    // 4. Growth Velocity Meter (with percentages)
    const growthVelocity = await page.locator('.bg-bg-primary').filter({ hasText: 'سرعت رشد' }).first();
    if (await growthVelocity.count() > 0) {
      await growthVelocity.screenshot({
        path: 'tests/screenshots/customers-growth-velocity.png'
      });
      console.log('Growth Velocity Meter screenshot saved');
      
      // Check for Persian percentages
      const growthText = await growthVelocity.textContent();
      console.log('\nChecking Persian percentages:');
      if (growthText.includes('۳.۲')) console.log('✓ Found 3.2% as ۳.۲%');
      if (growthText.includes('۴.۰')) console.log('✓ Found 4.0% as ۴.۰%');
      if (growthText.includes('۲.۸')) console.log('✓ Found 2.8% as ۲.۸%');
      if (growthText.includes('۳.۶')) console.log('✓ Found 3.6% as ۳.۶%');
    }
    
    // 5. Customer Flow Diagram
    const customerFlow = await page.locator('.bg-bg-primary').filter({ hasText: 'جریان مشتری' }).first();
    if (await customerFlow.count() > 0) {
      await customerFlow.screenshot({
        path: 'tests/screenshots/customers-flow-diagram.png'
      });
      console.log('Customer Flow Diagram screenshot saved');
      
      // Check for Persian numbers in flow diagram
      const flowText = await customerFlow.textContent();
      console.log('\nChecking Customer Flow Persian numbers:');
      if (flowText.includes('۴۸۷')) console.log('✓ Found 487 as ۴۸۷');
      if (flowText.includes('۳۱۲')) console.log('✓ Found 312 as ۳۱۲');
      if (flowText.includes('۷۸.۲')) console.log('✓ Found 78.2% as ۷۸.۲%');
      if (flowText.includes('۲.۹')) console.log('✓ Found 2.9% as ۲.۹%');
    }
    
    // 6. Cohort Analysis (with dates and currency)
    await page.evaluate(() => window.scrollTo(0, 1200));
    await page.waitForTimeout(500);
    
    const cohortAnalysis = await page.locator('.bg-bg-primary').filter({ hasText: 'تحلیل کوهورت' }).first();
    if (await cohortAnalysis.count() > 0) {
      await cohortAnalysis.screenshot({
        path: 'tests/screenshots/customers-cohort-analysis.png'
      });
      console.log('Cohort Analysis screenshot saved');
      
      // Check for Persian translations
      const cohortText = await cohortAnalysis.textContent();
      console.log('\nChecking Cohort Analysis translations:');
      if (cohortText.includes('تحلیل نگهداری')) console.log('✓ Found "Retention analysis" translated');
      if (cohortText.includes('قوی')) console.log('✓ Found "Strong" translated to "قوی"');
      if (cohortText.includes('ضعیف')) console.log('✓ Found "Weak" translated to "ضعیف"');
      if (cohortText.includes('میانگین')) console.log('✓ Found "Average" translated to "میانگین"');
    }
    
    console.log('\\nAll tests completed successfully!');
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();