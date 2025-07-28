import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  const page = await context.newPage();
  
  try {
    console.log('Testing Cohort Analysis Persian localization in detail...');
    
    // Navigate to customers page
    await page.goto('http://localhost:3001/main-menu/customers', { 
      waitUntil: 'networkidle' 
    });
    
    await page.waitForTimeout(3000);
    
    // Take full page screenshot first
    await page.screenshot({
      path: 'tests/screenshots/customers-full-page-latest.png',
      fullPage: true
    });
    console.log('Full page screenshot saved');
    
    // Look for cohort table by its unique structure
    await page.evaluate(() => window.scrollTo(0, 800));
    await page.waitForTimeout(500);
    
    // Try to find the cohort table by looking for the month headers (M0, M1, etc)
    const cohortTable = await page.locator('table:has(th:has-text("M0"))').first();
    
    if (await cohortTable.count() > 0) {
      console.log('Found Cohort Analysis table by structure');
      
      // Get the whole component including title
      const cohortComponent = await cohortTable.locator('..').locator('..').locator('..');
      
      await cohortComponent.screenshot({
        path: 'tests/screenshots/cohort-analysis-complete.png'
      });
      console.log('Complete Cohort Analysis component screenshot saved');
      
      // Check table headers
      const headers = await cohortTable.locator('thead th').allTextContents();
      console.log('\nTable headers:', headers);
      
      // Check for Persian content in cells
      const firstRowCells = await cohortTable.locator('tbody tr').first().locator('td').allTextContents();
      console.log('\nFirst row content:', firstRowCells.slice(0, 5));
      
      // Check summary section
      const summaryText = await cohortComponent.locator('text=/Average|میانگین/').allTextContents();
      console.log('\nSummary labels found:', summaryText);
      
    } else {
      console.log('Could not find cohort table by structure');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();