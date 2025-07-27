import { test, expect } from '@playwright/test';

test.describe('Dashboard Button in Sidebar', () => {
  test.beforeEach(async ({ page }) => {
    // Start at the home page
    await page.goto('/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(2000); // Wait for React to render
  });

  test('Dashboard button appears above sidebar menu in English', async ({ page }) => {
    console.log('🚀 Testing dashboard button in English...');
    
    // Ensure we're in English mode (default)
    const currentLang = await page.locator('html').getAttribute('lang');
    console.log('Current language:', currentLang);
    
    // Check if sidebar is visible on desktop, if not open it
    const sidebarVisible = await page.locator('aside').isVisible();
    if (!sidebarVisible) {
      console.log('Opening sidebar...');
      // Click hamburger menu if on mobile
      const hamburger = page.locator('button[aria-label*="Toggle sidebar"]');
      if (await hamburger.isVisible()) {
        await hamburger.click();
        await page.waitForTimeout(500);
      }
    }
    
    // Look for the dashboard button
    const dashboardButton = page.locator('aside button:has-text("Dashboard")').first();
    
    // Verify button exists
    await expect(dashboardButton).toBeVisible({ timeout: 10000 });
    console.log('✅ Dashboard button found');
    
    // Verify it's above the first menu item (Main Menu)
    const sidebar = page.locator('aside');
    const buttons = sidebar.locator('button');
    const buttonTexts = await buttons.allTextContents();
    console.log('Button order:', buttonTexts.slice(0, 3));
    
    // First button should be Dashboard
    expect(buttonTexts[0]).toContain('Dashboard');
    
    // Verify button styling
    const buttonClass = await dashboardButton.getAttribute('class');
    expect(buttonClass).toContain('bg-blue-600');
    expect(buttonClass).toContain('text-white');
    console.log('✅ Button has correct blue styling');
    
    // Verify it has the dashboard icon
    const icon = dashboardButton.locator('svg').first();
    await expect(icon).toBeVisible();
    console.log('✅ Dashboard icon present');
    
    // Test navigation
    await dashboardButton.click();
    await page.waitForURL('/');
    console.log('✅ Navigation to home page works');
    
    // Take screenshot
    await page.screenshot({ 
      path: 'tests/dashboard-button-english.png', 
      fullPage: false,
      clip: { x: 0, y: 0, width: 300, height: 600 }
    });
    console.log('📸 English screenshot saved');
  });

  test('Dashboard button appears above sidebar menu in Persian', async ({ page }) => {
    console.log('🚀 Testing dashboard button in Persian...');
    
    // Switch to Persian language
    const languageToggle = page.locator('button[aria-label*="Switch Language"]');
    if (await languageToggle.isVisible()) {
      await languageToggle.click();
      await page.waitForTimeout(1000);
    }
    
    // Verify we're in Persian mode
    const htmlLang = await page.locator('html').getAttribute('lang');
    const htmlDir = await page.locator('html').getAttribute('dir');
    console.log('Language:', htmlLang, 'Direction:', htmlDir);
    expect(htmlDir).toBe('rtl');
    
    // Check if sidebar is visible, if not open it
    const sidebarVisible = await page.locator('aside').isVisible();
    if (!sidebarVisible) {
      console.log('Opening sidebar...');
      const hamburger = page.locator('button[aria-label*="sidebar"]');
      if (await hamburger.isVisible()) {
        await hamburger.click();
        await page.waitForTimeout(500);
      }
    }
    
    // Look for the dashboard button with Persian text
    const dashboardButton = page.locator('aside button:has-text("داشبورد")').first();
    
    // Verify button exists
    await expect(dashboardButton).toBeVisible({ timeout: 10000 });
    console.log('✅ Dashboard button found in Persian');
    
    // Verify it's above the first menu item
    const sidebar = page.locator('aside');
    const buttons = sidebar.locator('button');
    const buttonTexts = await buttons.allTextContents();
    console.log('Button order in Persian:', buttonTexts.slice(0, 3));
    
    // First button should be Dashboard in Persian
    expect(buttonTexts[0]).toContain('داشبورد');
    
    // Verify RTL layout
    const buttonClass = await dashboardButton.getAttribute('class');
    expect(buttonClass).toContain('flex-row-reverse'); // RTL flex direction
    console.log('✅ Button has correct RTL layout');
    
    // Verify styling remains consistent
    expect(buttonClass).toContain('bg-blue-600');
    expect(buttonClass).toContain('text-white');
    console.log('✅ Button styling consistent in Persian');
    
    // Test navigation
    await dashboardButton.click();
    await page.waitForURL('/');
    console.log('✅ Navigation works in Persian');
    
    // Take screenshot
    await page.screenshot({ 
      path: 'tests/dashboard-button-persian.png', 
      fullPage: false,
      clip: { x: 0, y: 0, width: 300, height: 600 }
    });
    console.log('📸 Persian screenshot saved');
  });

  test('Dashboard button is full width of sidebar', async ({ page }) => {
    console.log('🚀 Testing dashboard button width...');
    
    // Ensure sidebar is visible
    const sidebarVisible = await page.locator('aside').isVisible();
    if (!sidebarVisible) {
      const hamburger = page.locator('button[aria-label*="Toggle sidebar"]');
      if (await hamburger.isVisible()) {
        await hamburger.click();
        await page.waitForTimeout(500);
      }
    }
    
    // Get sidebar and button dimensions
    const sidebar = page.locator('aside');
    const dashboardButton = sidebar.locator('button:has-text("Dashboard")').first();
    
    await expect(dashboardButton).toBeVisible();
    
    // Check that button takes full width
    const buttonBox = await dashboardButton.boundingBox();
    const sidebarBox = await sidebar.boundingBox();
    
    if (buttonBox && sidebarBox) {
      const buttonWidth = buttonBox.width;
      const sidebarWidth = sidebarBox.width;
      const widthRatio = buttonWidth / sidebarWidth;
      
      console.log(`Button width: ${buttonWidth}px`);
      console.log(`Sidebar width: ${sidebarWidth}px`);
      console.log(`Width ratio: ${(widthRatio * 100).toFixed(1)}%`);
      
      // Button should be at least 90% of sidebar width (accounting for padding)
      expect(widthRatio).toBeGreaterThan(0.9);
      console.log('✅ Button is full width of sidebar');
    }
  });
});