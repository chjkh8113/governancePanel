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
    
    console.log('Taking English screenshot...');
    await page.screenshot({ 
      path: 'tests/screenshots/current-status-english.png',
      fullPage: true 
    });
    
    // Find and click language button
    console.log('Looking for language switcher...');
    const langButton = await page.locator('button:has-text("English")').first();
    if (await langButton.count() > 0) {
      await langButton.click();
      await page.waitForTimeout(500);
      
      // Click Persian option
      const persianOption = await page.locator('text=فارسی').first();
      if (await persianOption.count() > 0) {
        console.log('Switching to Persian...');
        await persianOption.click();
        await page.waitForTimeout(2000);
        
        console.log('Taking Persian screenshot...');
        await page.screenshot({ 
          path: 'tests/screenshots/current-status-persian.png',
          fullPage: true 
        });
        
        // Check for Persian content
        const bodyText = await page.textContent('body');
        const hasPersianNumerals = /[۰-۹]/.test(bodyText);
        const hasRial = bodyText.includes('ریال');
        
        console.log('Persian numerals found:', hasPersianNumerals);
        console.log('Rial currency found:', hasRial);
        
        // Take screenshot of KPI section
        const kpiSection = await page.locator('.grid.gap-4').first();
        if (await kpiSection.count() > 0) {
          await kpiSection.screenshot({
            path: 'tests/screenshots/kpi-section-persian.png'
          });
        }
      }
    } else {
      console.log('Language button not found');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();