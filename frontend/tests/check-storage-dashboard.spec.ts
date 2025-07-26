import { test, expect } from '@playwright/test';

test('Check Storage Dashboard at localhost:3002', async ({ page }) => {
  const consoleMessages: { type: string; text: string }[] = [];
  
  // Capture all console messages
  page.on('console', msg => {
    consoleMessages.push({
      type: msg.type(),
      text: msg.text()
    });
  });
  
  // Capture network errors
  page.on('pageerror', error => {
    console.error('Page error:', error.message);
  });
  
  console.log('🚀 Navigating to http://localhost:3002/main-menu/storage-dashboard...');
  
  try {
    // Navigate to the storage dashboard with full URL
    const response = await page.goto('http://localhost:3002/main-menu/storage-dashboard', { 
      waitUntil: 'networkidle',
      timeout: 30000 
    });
    
    // Check response status
    if (response) {
      console.log(`Response status: ${response.status()}`);
      console.log(`Response URL: ${response.url()}`);
    }
    
    // Wait for any potential React rendering
    await page.waitForTimeout(3000);
    
    // Take a screenshot
    const screenshotPath = 'tests/storage-dashboard-check.png';
    await page.screenshot({ 
      path: screenshotPath, 
      fullPage: true 
    });
    console.log(`📸 Screenshot saved to: ${screenshotPath}`);
    
    // Get page title
    const title = await page.title();
    console.log(`Page title: ${title}`);
    
    // Get all text content on the page
    const pageContent = await page.textContent('body');
    console.log('\n📄 Page content preview:');
    console.log(pageContent?.substring(0, 500) + '...');
    
    // Check for specific elements
    const hasStorageTitle = await page.locator('text=/storage/i').count() > 0;
    console.log(`\nContains "Storage" text: ${hasStorageTitle}`);
    
    // Check for error messages
    const errorElements = await page.locator('[class*="error"], [class*="Error"]').count();
    console.log(`Error elements found: ${errorElements}`);
    
    // Log console messages
    if (consoleMessages.length > 0) {
      console.log('\n🔍 Console messages:');
      consoleMessages.forEach(msg => {
        console.log(`[${msg.type}] ${msg.text}`);
      });
    }
    
    // Check if we got redirected
    const currentUrl = page.url();
    console.log(`\nCurrent URL: ${currentUrl}`);
    
    // Basic assertion - page should load
    expect(response?.status()).toBeLessThan(400);
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    
    // Still take a screenshot on error
    try {
      await page.screenshot({ 
        path: 'tests/storage-dashboard-error.png', 
        fullPage: true 
      });
      console.log('📸 Error screenshot saved');
    } catch (screenshotError) {
      console.error('Failed to take error screenshot:', screenshotError);
    }
    
    throw error;
  }
});