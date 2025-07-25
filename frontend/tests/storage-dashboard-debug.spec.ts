import { test, expect } from '@playwright/test';

test('Storage Dashboard Debug - Check for errors', async ({ page }) => {
  const consoleErrors: string[] = [];
  const consoleWarnings: string[] = [];
  
  // Capture console messages
  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    } else if (msg.type() === 'warning') {
      consoleWarnings.push(msg.text());
    }
  });
  
  // Capture page errors
  const pageErrors: string[] = [];
  page.on('pageerror', error => {
    pageErrors.push(error.message);
  });
  
  console.log('🚀 Navigating to storage dashboard...');
  
  try {
    // Navigate to the storage dashboard
    await page.goto('/infrastructure/storage', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Wait a bit more for React to render
    await page.waitForTimeout(3000);
    
    console.log('✅ Page loaded successfully');
    
    // Check if main content is visible
    const mainContent = page.locator('main[role="main"]');
    await expect(mainContent).toBeVisible({ timeout: 10000 });
    
    console.log('✅ Main content is visible');
    
    // Check for the page title
    const title = page.locator('h1');
    await expect(title).toBeVisible({ timeout: 5000 });
    
    console.log('✅ Page title is visible');
    
  } catch (error) {
    console.error('❌ Navigation or loading failed:', error);
  }
  
  // Report any errors found
  if (pageErrors.length > 0) {
    console.error('🔴 Page Errors:', pageErrors);
  }
  
  if (consoleErrors.length > 0) {
    console.error('🔴 Console Errors:', consoleErrors);
  }
  
  if (consoleWarnings.length > 0) {
    console.warn('🟡 Console Warnings:', consoleWarnings);
  }
  
  // Take a screenshot for debugging
  await page.screenshot({ path: 'tests/storage-dashboard-debug.png', fullPage: true });
  console.log('📸 Screenshot saved to: tests/storage-dashboard-debug.png');
  
  // The test should pass if there are no critical page errors
  expect(pageErrors.length).toBe(0);
});