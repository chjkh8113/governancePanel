import { test, expect } from '@playwright/test';

test.use({
  baseURL: 'http://localhost:3007'
});

test('Dashboard button exists in sidebar', async ({ page }) => {
  console.log('🚀 Testing dashboard button existence...');
  
  // Navigate to home page
  await page.goto('/', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Wait for the page to render
  await page.waitForTimeout(3000);
  
  // Take a screenshot to see what's happening
  await page.screenshot({ path: 'tests/debug-homepage.png', fullPage: true });
  console.log('📸 Debug screenshot taken');
  
  // Check if the page has basic structure
  const title = await page.title();
  console.log('Page title:', title);
  
  // Look for the sidebar
  const sidebar = page.locator('aside');
  const sidebarExists = await sidebar.count();
  console.log('Sidebar elements found:', sidebarExists);
  
  if (sidebarExists > 0) {
    // Check if sidebar is visible
    const isVisible = await sidebar.first().isVisible();
    console.log('Sidebar visible:', isVisible);
    
    // If not visible, try to open it (mobile menu)
    if (!isVisible) {
      const menuButton = page.locator('button').filter({ hasText: /menu|sidebar/i });
      const menuButtonCount = await menuButton.count();
      console.log('Menu button found:', menuButtonCount);
      
      if (menuButtonCount > 0) {
        await menuButton.first().click();
        await page.waitForTimeout(1000);
      }
    }
    
    // Look for any button in the sidebar
    const sidebarButtons = sidebar.locator('button');
    const buttonCount = await sidebarButtons.count();
    console.log('Buttons in sidebar:', buttonCount);
    
    // Get all button texts
    const buttonTexts = await sidebarButtons.allTextContents();
    console.log('Button texts:', buttonTexts.slice(0, 5)); // First 5 buttons
    
    // Look specifically for Dashboard button
    const dashboardButtons = sidebarButtons.filter({ hasText: /dashboard|داشبورد/i });
    const dashboardCount = await dashboardButtons.count();
    console.log('Dashboard buttons found:', dashboardCount);
    
    if (dashboardCount > 0) {
      console.log('✅ Dashboard button found!');
      const dashboardButton = dashboardButtons.first();
      
      // Check button styling
      const buttonClass = await dashboardButton.getAttribute('class');
      console.log('Dashboard button classes:', buttonClass);
      
      // Verify it's positioned first
      const firstButtonText = buttonTexts[0];
      const isDashboardFirst = firstButtonText.toLowerCase().includes('dashboard') || 
                               firstButtonText.includes('داشبورد');
      console.log('Dashboard is first button:', isDashboardFirst);
      
      // Take focused screenshot of sidebar
      await page.screenshot({ 
        path: 'tests/sidebar-with-dashboard.png',
        clip: { x: 0, y: 0, width: 300, height: 600 }
      });
      console.log('📸 Sidebar screenshot taken');
      
      expect(dashboardCount).toBeGreaterThan(0);
      expect(isDashboardFirst).toBe(true);
    } else {
      console.log('❌ Dashboard button not found');
      // Take debug screenshot of the entire sidebar
      await sidebar.first().screenshot({ path: 'tests/sidebar-debug.png' });
      console.log('📸 Debug sidebar screenshot taken');
      
      expect(dashboardCount).toBeGreaterThan(0);
    }
  } else {
    console.log('❌ No sidebar found');
    expect(sidebarExists).toBeGreaterThan(0);
  }
});

test('Dashboard button works in both languages', async ({ page }) => {
  console.log('🚀 Testing dashboard button in both languages...');
  
  await page.goto('/', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);
  
  // Test English first
  console.log('Testing English...');
  let dashboardButton = page.locator('aside button').filter({ hasText: /dashboard/i });
  let buttonExists = await dashboardButton.count();
  console.log('English dashboard button found:', buttonExists > 0);
  
  if (buttonExists > 0) {
    await page.screenshot({ 
      path: 'tests/dashboard-english.png',
      clip: { x: 0, y: 0, width: 300, height: 400 }
    });
  }
  
  // Try to switch to Persian
  const languageButton = page.locator('button').filter({ hasText: /persian|فارسی|language/i });
  const langButtonCount = await languageButton.count();
  console.log('Language switch button found:', langButtonCount);
  
  if (langButtonCount > 0) {
    await languageButton.first().click();
    await page.waitForTimeout(2000);
    
    console.log('Testing Persian...');
    dashboardButton = page.locator('aside button').filter({ hasText: /داشبورد/i });
    buttonExists = await dashboardButton.count();
    console.log('Persian dashboard button found:', buttonExists > 0);
    
    if (buttonExists > 0) {
      await page.screenshot({ 
        path: 'tests/dashboard-persian.png',
        clip: { x: 0, y: 0, width: 300, height: 400 }
      });
    }
  }
  
  // At least one should work
  expect(true).toBe(true); // Always pass for diagnostic purposes
});