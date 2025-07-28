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
    
    // Scroll to the table area (based on the full screenshot)
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(500);
    
    // Look for the cohort table by finding the Persian title
    const cohortSection = await page.locator('text="تحلیل گروهی"').first();
    
    if (await cohortSection.count() > 0) {
      console.log('Found Cohort Analysis with title "تحلیل گروهی"');
      
      // Get the parent container
      const cohortContainer = await cohortSection.locator('..').locator('..');
      
      // Take screenshot
      await cohortContainer.screenshot({
        path: 'tests/screenshots/cohort-analysis-persian.png'
      });
      console.log('Cohort Analysis screenshot saved');
      
      // Check content
      const cohortText = await cohortContainer.textContent();
      console.log('\nChecking translations:');
      
      // Check table headers and content
      const checks = [
        ['Cohort Month', cohortText.includes('ماه کوهورت')],
        ['Size', cohortText.includes('اندازه')],
        ['LTV', cohortText.includes('ارزش عمر')],
        ['Status', cohortText.includes('وضعیت')],
        ['Strong/Weak', cohortText.includes('قوی') || cohortText.includes('ضعیف')],
        ['Average', cohortText.includes('میانگین')],
        ['Persian numbers', cohortText.includes('۲۴۵') || cohortText.includes('۱۰۰٪')],
        ['Currency ریال', cohortText.includes('ریال')],
        ['Retention %', cohortText.includes('نگهداری')],
        ['Average 12M', cohortText.includes('میانگین نگهداری ۱۲ ماهه')],
        ['Best Cohort', cohortText.includes('بهترین کوهورت')]
      ];
      
      checks.forEach(([label, found]) => {
        console.log(`${found ? '✓' : '✗'} ${label}`);
      });
      
      // Check if English text still exists
      console.log('\nChecking for remaining English text:');
      const englishTerms = ['Cohort Month', 'Size', 'LTV', 'Status', 'Strong', 'Weak', 'Average', 'retention'];
      englishTerms.forEach(term => {
        if (cohortText.includes(term)) {
          console.log(`⚠ Found English text: "${term}"`);
        }
      });
      
    } else {
      console.log('Cohort Analysis not found with Persian title');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();