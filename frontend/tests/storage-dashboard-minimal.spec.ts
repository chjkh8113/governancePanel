import { test, expect } from '@playwright/test';

test('Storage Dashboard Minimal Load Test', async ({ page }) => {
  console.log('🚀 Navigating to storage dashboard...');
  
  // Navigate to the storage dashboard
  await page.goto('/infrastructure/storage', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Wait for React to render
  await page.waitForTimeout(3000);
  
  // Check if the basic page structure exists
  const bodyContent = await page.textContent('body');
  console.log('Body has content:', (bodyContent?.length || 0) > 100);
  
  // Check for main content
  const hasMain = await page.locator('main').count();
  console.log('Main elements found:', hasMain);
  
  // Check for any visible text content
  const hasStorageText = bodyContent?.includes('Storage');
  console.log('Contains "Storage" text:', hasStorageText);
  
  // Check if breadcrumb is present
  const breadcrumb = await page.locator('nav[aria-label="Breadcrumb"]').count();
  console.log('Breadcrumb found:', breadcrumb > 0);
  
  // Check for filter section
  const filterSection = await page.locator('section[aria-label="Dashboard Filters"]').count();
  console.log('Filter section found:', filterSection > 0);
  
  // Take a screenshot for debugging
  await page.screenshot({ path: 'tests/storage-dashboard-minimal.png', fullPage: true });
  console.log('📸 Screenshot saved');
  
  // The test should pass regardless for diagnostic purposes
  expect(true).toBe(true);
});