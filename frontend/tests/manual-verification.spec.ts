import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'http://localhost:3007'
});

test('Manual verification - Dashboard button inspection', async ({ page }) => {
  console.log('🚀 Manual verification of dashboard button...');
  
  // Navigate to home page
  await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  
  // Wait for the page to load
  await page.waitForTimeout(5000);
  
  // Take full page screenshot
  await page.screenshot({ path: 'tests/full-page-current.png', fullPage: true });
  console.log('📸 Full page screenshot taken');
  
  // Check HTML structure
  const htmlContent = await page.content();
  
  // Look for dashboard button in HTML
  const hasDashboardButton = htmlContent.includes('Dashboard') || htmlContent.includes('داشبورد');
  console.log('Dashboard text found in HTML:', hasDashboardButton);
  
  // Look for specific button classes
  const hasBlueButton = htmlContent.includes('bg-blue-600');
  console.log('Blue button classes found:', hasBlueButton);
  
  // Check sidebar structure
  const sidebar = page.locator('aside');
  const sidebarHTML = await sidebar.innerHTML();
  console.log('Sidebar HTML length:', sidebarHTML.length);
  
  // Write sidebar HTML to file for inspection
  await page.evaluate((html) => {
    console.log('SIDEBAR HTML:', html.substring(0, 1000));
  }, sidebarHTML);
  
  // Check if we're actually on the right branch by looking for the translation
  const pageHTML = await page.content();
  const hasNavTranslation = pageHTML.includes('common.navigation.dashboard');
  console.log('Dashboard translation key found:', hasNavTranslation);
  
  // Try to find any button with blue background
  const blueButtons = page.locator('button').filter({ hasText: /.*/ }).filter((locator) => {
    return locator.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return style.backgroundColor.includes('rgb(37, 99, 235)') || // blue-600
             el.className.includes('bg-blue-600');
    });
  });
  
  const blueButtonCount = await blueButtons.count();
  console.log('Blue buttons found:', blueButtonCount);
  
  // Take a screenshot focusing on the sidebar area
  await page.screenshot({ 
    path: 'tests/sidebar-focus.png',
    clip: { x: 0, y: 0, width: 400, height: 800 }
  });
  
  // Log conclusion
  console.log('=== VERIFICATION SUMMARY ===');
  console.log('Dashboard text in HTML:', hasDashboardButton);
  console.log('Blue button styles found:', hasBlueButton);
  console.log('Translation key found:', hasNavTranslation);
  console.log('Blue buttons count:', blueButtonCount);
  
  // Always pass - this is for inspection
  expect(true).toBe(true);
});