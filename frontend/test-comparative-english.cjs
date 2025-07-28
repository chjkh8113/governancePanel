const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();
  
  // Navigate to revenue page
  await page.goto('http://localhost:3000/main-menu/revenue');
  
  // Wait for page load
  await page.waitForLoadState('networkidle');
  
  // Try to change to Persian
  try {
    // Look for language button
    const langButton = await page.locator('button:has-text("EN"), button:has-text("انگلیسی")').first();
    if (await langButton.isVisible()) {
      await langButton.click();
      
      // Click Persian option
      const persianOption = await page.locator('text=فارسی').first();
      if (await persianOption.isVisible()) {
        await persianOption.click();
        await page.waitForTimeout(2000);
      }
    }
  } catch (e) {
    console.log('Could not change language:', e.message);
  }
  
  // Wait for comparative performance section
  await page.waitForTimeout(3000);
  
  // Scroll to comparative performance section
  const comparativeSection = await page.locator('text=/Quick Insights|بینش‌های سریع/').first();
  if (await comparativeSection.isVisible()) {
    await comparativeSection.scrollIntoViewIfNeeded();
  }
  
  // Take screenshot
  await page.screenshot({ path: 'comparative-section-debug.png', fullPage: true });
  
  // Check for English text
  const englishTexts = [
    'Quick Insights',
    'Best performing',
    'Strong year-over-year growth',
    'Overall Trend',
    'out of',
    'periods showing positive growth'
  ];
  
  console.log('Checking for English text in Comparative Performance section:');
  for (const text of englishTexts) {
    const element = await page.locator(`text="${text}"`).first();
    if (await element.isVisible({ timeout: 1000 }).catch(() => false)) {
      console.log(`❌ Found English text: "${text}"`);
      const box = await element.boundingBox();
      if (box) {
        await page.screenshot({ 
          path: `english-text-${text.replace(/\s+/g, '-')}.png`,
          clip: {
            x: Math.max(0, box.x - 50),
            y: Math.max(0, box.y - 20),
            width: box.width + 100,
            height: box.height + 40
          }
        });
      }
    } else {
      console.log(`✅ "${text}" not found (properly translated)`);
    }
  }
  
  // Get the actual text content
  const comparativeContent = await page.locator('.bg-bg-primary >> text=/Quick Insights|بینش‌های سریع/').locator('..').locator('..').textContent();
  console.log('\nActual content in comparative section:');
  console.log(comparativeContent);
  
  await browser.close();
})();