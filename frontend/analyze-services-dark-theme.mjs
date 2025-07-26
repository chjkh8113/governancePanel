import { chromium } from 'playwright';

const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();

console.log('Navigating to services page...');
await page.goto('http://localhost:3001/main-menu/services');

console.log('Waiting for page to load...');
await page.waitForTimeout(2000);

console.log('Enabling dark mode...');
// Click the theme toggle button - it's a button with Moon/Sun/Monitor icon
const themeButton = await page.locator('button:has(svg.lucide-sun), button:has(svg.lucide-moon), button:has(svg.lucide-monitor)').first();
await themeButton.click();

// If we see a sun icon, we're in light mode, click again to get to dark
const sunIcon = await page.locator('svg.lucide-sun').count();
if (sunIcon > 0) {
  await themeButton.click();
}

// Wait for theme transition
await page.waitForTimeout(1000);

console.log('Taking screenshot...');
await page.screenshot({ 
  path: 'test-results/services-dark-theme.png',
  fullPage: true 
});

console.log('Analyzing content quality...');
const elements = await page.$$eval('*', els => 
  els.filter(el => {
    const tag = el.tagName.toLowerCase();
    const isVisible = el.offsetWidth > 0 && el.offsetHeight > 0;
    const hasText = el.textContent?.trim().length > 0;
    const isContentElement = !['html', 'head', 'script', 'style', 'meta', 'link', 'title'].includes(tag);
    
    return isVisible && hasText && isContentElement;
  }).map(el => {
    const styles = window.getComputedStyle(el);
    const bgColor = styles.backgroundColor;
    const textColor = styles.color;
    
    // Parse RGB values
    const parseRgb = (color) => {
      const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (match) {
        return {
          r: parseInt(match[1]),
          g: parseInt(match[2]),
          b: parseInt(match[3])
        };
      }
      return null;
    };
    
    const bg = parseRgb(bgColor);
    const text = parseRgb(textColor);
    
    return {
      tag: el.tagName,
      text: el.textContent?.substring(0, 50),
      bgColor,
      textColor,
      contrast: bg && text ? calculateContrast(bg, text) : null
    };
    
    function calculateContrast(bg, text) {
      const getLuminance = (color) => {
        const sRGB = [color.r, color.g, color.b].map(val => {
          val = val / 255;
          return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
      };
      
      const l1 = getLuminance(text);
      const l2 = getLuminance(bg);
      const lighter = Math.max(l1, l2);
      const darker = Math.min(l1, l2);
      
      return (lighter + 0.05) / (darker + 0.05);
    }
  })
);

// Count issues
const issues = elements.filter(el => el.contrast && el.contrast < 4.5);
const score = Math.max(0, 100 - issues.length);

console.log('\n=== Services Dashboard Dark Theme Analysis ===');
console.log(`Total elements analyzed: ${elements.length}`);
console.log(`Low contrast issues found: ${issues.length}`);
console.log(`\nContent Quality Score: ${score}/100`);
console.log('Target Score: 60+');
console.log(`Status: ${score >= 60 ? '✅ PASS' : '❌ FAIL'}\n`);

if (issues.length > 0) {
  console.log('Low contrast elements:');
  issues.slice(0, 10).forEach((issue, i) => {
    console.log(`${i + 1}. ${issue.tag}: "${issue.text}" - Contrast: ${issue.contrast?.toFixed(2)}`);
  });
  
  if (issues.length > 10) {
    console.log(`... and ${issues.length - 10} more`);
  }
}

await browser.close();