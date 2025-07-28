import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Testing Cohort Analysis Persian localization...');
    
    // Navigate to customers page
    await page.goto('http://localhost:3001/main-menu/customers', { 
      waitUntil: 'networkidle' 
    });
    
    await page.waitForTimeout(3000);
    
    // Try different scroll positions to find the Cohort Analysis
    const scrollPositions = [800, 1200, 1600, 2000, 2400];
    let foundCohort = false;
    
    for (const position of scrollPositions) {
      await page.evaluate((pos) => window.scrollTo(0, pos), position);
      await page.waitForTimeout(500);
      
      // Look for text containing "تحلیل کوهورت" or cohort table elements
      const cohortSection = await page.locator('text="تحلیل کوهورت"').first();
      
      if (await cohortSection.count() > 0) {
        console.log(`Found Cohort Analysis at scroll position ${position}`);
        foundCohort = true;
        
        // Get the parent container that includes the whole component
        const cohortContainer = await cohortSection.locator('..').locator('..');
        
        // Take screenshot
        await cohortContainer.screenshot({
          path: 'tests/screenshots/customers-cohort-analysis.png'
        });
        console.log('Cohort Analysis screenshot saved');
        
        // Check content
        const cohortText = await cohortContainer.textContent();
        console.log('\nChecking Cohort Analysis translations:');
        
        // Check for Persian translations
        if (cohortText.includes('تحلیل نگهداری')) console.log('✓ Found "Retention analysis" translated');
        if (cohortText.includes('ماه کوهورت')) console.log('✓ Found "Cohort Month" translated');
        if (cohortText.includes('اندازه')) console.log('✓ Found "Size" translated');
        if (cohortText.includes('ارزش عمر')) console.log('✓ Found "LTV" translated');
        if (cohortText.includes('وضعیت')) console.log('✓ Found "Status" translated');
        if (cohortText.includes('قوی')) console.log('✓ Found "Strong" translated to "قوی"');
        if (cohortText.includes('ضعیف')) console.log('✓ Found "Weak" translated to "ضعیف"');
        if (cohortText.includes('میانگین')) console.log('✓ Found "Average" translated to "میانگین"');
        if (cohortText.includes('میانگین نگهداری ۱۲ ماهه')) console.log('✓ Found "Average 12M Retention" translated');
        if (cohortText.includes('بهترین کوهورت')) console.log('✓ Found "Best Cohort" translated');
        
        // Check for Persian numbers
        if (cohortText.includes('۱۰۰٪')) console.log('✓ Found retention percentages in Persian');
        if (cohortText.includes('۲۴۵')) console.log('✓ Found cohort sizes in Persian');
        if (cohortText.includes('نگهداری')) console.log('✓ Found "retention" translated');
        
        break;
      }
    }
    
    if (!foundCohort) {
      console.log('Cohort Analysis not found, taking full page screenshot...');
      await page.screenshot({
        path: 'tests/screenshots/full-page-search-cohort.png',
        fullPage: true
      });
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();