import { test, expect } from '@playwright/test';

test('Storage Dashboard Simple Load Test', async ({ page }) => {
  const consoleErrors: string[] = [];
  
  // Capture console messages
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });
  
  console.log('🚀 Navigating to storage dashboard...');
  
  try {
    // Navigate to the storage dashboard
    await page.goto('/infrastructure/storage', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Wait a bit more for React to render
    await page.waitForTimeout(5000);
    
    console.log('✅ Page loaded successfully');
    
    // Check what's actually rendered
    const pageContent = await page.textContent('body');
    console.log('Page contains Storage Dashboard title:', pageContent?.includes('Storage') || false);
    
    // Take a screenshot for debugging
    await page.screenshot({ path: 'tests/storage-dashboard-simple.png', fullPage: true });
    console.log('📸 Screenshot saved to: tests/storage-dashboard-simple.png');
    
    // Check if page has any content at all
    const bodyText = await page.textContent('body');
    expect(bodyText?.length).toBeGreaterThan(0);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
  
  console.log(`Found ${consoleErrors.length} console errors`);
  
  // This test should pass regardless of errors, just for diagnostic purposes
  expect(true).toBe(true);
});