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
    
    // Scroll down to find KPI Grid
    await page.evaluate(() => window.scrollBy(0, 500));
    await page.waitForTimeout(1000);
    
    // Look for the KPI grid section
    const kpiGridSection = await page.locator('h2:has-text("شاخص‌های کلیدی عملکرد")').locator('..').locator('..');
    
    if (await kpiGridSection.count() > 0) {
      console.log('Found KPI Grid section');
      
      // Take screenshot of KPI grid
      await kpiGridSection.screenshot({
        path: 'tests/screenshots/kpi-grid-full.png'
      });
      
      // Look for individual KPI cards in the grid
      const kpiCards = await kpiGridSection.locator('.bg-bg-primary.rounded-lg.shadow-sm.border').all();
      console.log(`Found ${kpiCards.length} KPI cards in grid`);
      
      // Check first few KPI cards
      for (let i = 0; i < Math.min(3, kpiCards.length); i++) {
        const card = kpiCards[i];
        const cardText = await card.textContent();
        
        console.log(`\n--- KPI Card ${i} ---`);
        
        // Look for currency values with ریال
        const rialMatches = cardText.match(/[\d,۰-۹]+\s*ریال/g);
        if (rialMatches) {
          console.log('Rial values found:', rialMatches);
        }
        
        // Look for "هزار" (thousand)
        const hezarMatches = cardText.match(/[\d,۰-۹]+\s*هزار/g);
        if (hezarMatches) {
          console.log('Hezar (thousand) found:', hezarMatches);
        }
        
        // Take screenshot of this specific card
        await card.screenshot({
          path: `tests/screenshots/kpi-card-${i}.png`
        });
      }
    } else {
      console.log('KPI Grid section not found, scrolling more...');
      await page.evaluate(() => window.scrollBy(0, 1000));
      await page.waitForTimeout(1000);
      
      // Try alternative selector
      const altGrid = await page.locator('.grid.grid-cols-1.md\\:grid-cols-2.xl\\:grid-cols-3.gap-4').first();
      if (await altGrid.count() > 0) {
        console.log('Found alternative grid');
        await altGrid.screenshot({
          path: 'tests/screenshots/alt-grid.png'
        });
        
        const cards = await altGrid.locator('.bg-bg-primary.rounded-lg').all();
        if (cards.length > 0) {
          const firstCardText = await cards[0].textContent();
          console.log('First card text:', firstCardText.substring(0, 200));
        }
      }
    }
    
    // Take full page screenshot
    await page.screenshot({
      path: 'tests/screenshots/full-page-persian.png',
      fullPage: true
    });
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
})();