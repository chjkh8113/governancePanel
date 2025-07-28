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
    
    // Get the page text
    const bodyText = await page.textContent('body');
    
    // Check current language
    const isPersian = bodyText.includes('وضعیت فعلی');
    console.log('Page is in Persian:', isPersian);
    
    // Find KPI cards
    const kpiCards = await page.locator('.bg-bg-primary.rounded-lg.shadow-sm').all();
    console.log(`Found ${kpiCards.length} cards`);
    
    // Check first few cards for Persian formatting
    for (let i = 0; i < Math.min(3, kpiCards.length); i++) {
      const cardText = await kpiCards[i].textContent();
      console.log(`\n--- Card ${i} ---`);
      
      // Look for currency values
      const currencyMatches = cardText.match(/(\d+[,۰-۹]*)\s*(ریال|IRR|\$)/g);
      if (currencyMatches) {
        console.log('Currency values found:', currencyMatches);
      }
      
      // Check for Persian numerals
      const persianNumerals = cardText.match(/[۰-۹]+/g);
      if (persianNumerals) {
        console.log('Persian numerals found:', persianNumerals);
      } else {
        console.log('No Persian numerals found');
      }
      
      // Check for "k" suffix
      const kSuffix = cardText.match(/\d+k/gi);
      if (kSuffix) {
        console.log('Found "k" suffix:', kSuffix);
      }
      
      // Check for "هزار"
      const hezar = cardText.match(/\d+\s*هزار/g);
      if (hezar) {
        console.log('Found "هزار":', hezar);
      }
    }
    
    // Take screenshot of a specific card
    if (kpiCards.length > 0) {
      await kpiCards[0].screenshot({
        path: 'tests/screenshots/first-kpi-card.png'
      });
    }
    
    // Look for date/time elements - check the header area
    const headerArea = await page.locator('.bg-bg-primary.shadow-sm.border-b').first();
    if (await headerArea.count() > 0) {
      const headerText = await headerArea.textContent();
      console.log('\nHeader area text:', headerText);
      
      // Look for date pattern
      const datePattern = /[۰-۹]{4}\/[۰-۹]{1,2}\/[۰-۹]{1,2}/;
      const timePattern = /[۰-۹]{1,2}:[۰-۹]{2}:[۰-۹]{2}/;
      
      const hasJalaliDate = datePattern.test(headerText);
      const hasPersianTime = timePattern.test(headerText);
      
      console.log('Has Jalali date format:', hasJalaliDate);
      console.log('Has Persian time format:', hasPersianTime);
    }
    
    // Also check for specific "آخرین به‌روزرسانی" text
    const lastUpdatedElements = await page.locator('p:has-text("آخرین به‌روزرسانی")').all();
    console.log(`Found ${lastUpdatedElements.length} "last updated" elements`);
    
    if (lastUpdatedElements.length > 0) {
      const lastUpdatedText = await lastUpdatedElements[0].textContent();
      console.log('Last updated text:', lastUpdatedText);
    }
    
    // Try to switch to English to compare
    const langButton = await page.locator('button:has-text("فارسی")').first();
    if (await langButton.count() > 0) {
      console.log('\nSwitching to English...');
      await langButton.click();
      await page.waitForTimeout(500);
      
      const englishOption = await page.locator('text=English').first();
      if (await englishOption.count() > 0) {
        await englishOption.click();
        await page.waitForTimeout(2000);
        
        await page.screenshot({ 
          path: 'tests/screenshots/current-status-english-compare.png',
          fullPage: true 
        });
        
        // Check a card in English
        const englishCards = await page.locator('.bg-bg-primary.rounded-lg.shadow-sm').all();
        if (englishCards.length > 0) {
          const englishText = await englishCards[0].textContent();
          console.log('\nFirst card in English:', englishText.substring(0, 200));
        }
      }
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();