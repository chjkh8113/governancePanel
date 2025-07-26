import { test, expect, Page } from '@playwright/test';

interface UIIssue {
  type: 'critical' | 'major' | 'minor';
  element: string;
  issue: string;
  suggestion: string;
  score: number; // Impact on overall score (0-10)
}

class UIEvaluator {
  private page: Page;
  private issues: UIIssue[] = [];

  constructor(page: Page) {
    this.page = page;
  }

  async evaluateLayout() {
    console.log('🔍 Evaluating layout and spacing...');
    
    // Check for proper spacing between elements
    const cards = await this.page.locator('.rounded-lg.shadow').all();
    for (let i = 0; i < cards.length - 1; i++) {
      const card1 = cards[i];
      const card2 = cards[i + 1];
      
      const box1 = await card1.boundingBox();
      const box2 = await card2.boundingBox();
      
      if (box1 && box2) {
        const gap = Math.abs(box2.y - (box1.y + box1.height));
        if (gap < 16) {
          this.issues.push({
            type: 'minor',
            element: `Card ${i + 1} and ${i + 2}`,
            issue: `Insufficient spacing between cards (${gap}px)`,
            suggestion: 'Increase spacing to at least 16px for better visual separation',
            score: 2
          });
        }
      }
    }

    // Check for consistent padding
    const containers = await this.page.locator('.p-4, .p-6').all();
    if (containers.length > 0) {
      console.log(`✅ Found ${containers.length} consistently padded containers`);
    }
  }

  async evaluateTypography() {
    console.log('🔍 Evaluating typography...');
    
    // Check for proper heading hierarchy
    const h1Count = await this.page.locator('h1').count();
    const h2Count = await this.page.locator('h2').count();
    const h3Count = await this.page.locator('h3').count();
    
    if (h1Count === 0) {
      this.issues.push({
        type: 'major',
        element: 'Page header',
        issue: 'No H1 heading found',
        suggestion: 'Add a proper H1 heading for the main page title',
        score: 5
      });
    }
    
    if (h1Count > 1) {
      this.issues.push({
        type: 'minor',
        element: 'Headings',
        issue: `Multiple H1 headings found (${h1Count})`,
        suggestion: 'Use only one H1 per page for better SEO and accessibility',
        score: 3
      });
    }

    // Check for readable font sizes
    const smallText = await this.page.locator('.text-xs').count();
    const normalText = await this.page.locator('.text-sm, .text-base').count();
    
    if (smallText > normalText * 0.3) {
      this.issues.push({
        type: 'minor',
        element: 'Text elements',
        issue: 'Too many extra-small text elements',
        suggestion: 'Consider using text-sm or larger for better readability',
        score: 2
      });
    }

    console.log(`📊 Typography stats: H1: ${h1Count}, H2: ${h2Count}, H3: ${h3Count}`);
  }

  async evaluateColors() {
    console.log('🔍 Evaluating color usage...');
    
    // Check for sufficient color contrast (simplified check)
    const elements = await this.page.locator('*[class*="text-gray-400"], *[class*="text-gray-500"]').all();
    
    if (elements.length > 10) {
      this.issues.push({
        type: 'minor',
        element: 'Text elements',
        issue: `Many low-contrast text elements found (${elements.length})`,
        suggestion: 'Review text color contrast for accessibility compliance',
        score: 3
      });
    }

    // Check for consistent color usage
    const primaryColors = await this.page.locator('*[class*="text-blue"], *[class*="bg-blue"]').count();
    const secondaryColors = await this.page.locator('*[class*="text-green"], *[class*="bg-green"]').count();
    
    console.log(`🎨 Color usage: Primary (blue): ${primaryColors}, Secondary (green): ${secondaryColors}`);
  }

  async evaluateResponsiveness() {
    console.log('🔍 Evaluating responsiveness...');
    
    // Test mobile viewport
    await this.page.setViewportSize({ width: 375, height: 667 });
    await this.page.waitForTimeout(500);
    
    // Check for horizontal overflow
    const bodyWidth = await this.page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = 375;
    
    if (bodyWidth > viewportWidth + 10) {
      this.issues.push({
        type: 'major',
        element: 'Page layout',
        issue: `Horizontal overflow detected (${bodyWidth}px > ${viewportWidth}px)`,
        suggestion: 'Ensure all content fits within mobile viewport',
        score: 6
      });
    }

    // Check for proper grid/flex layouts
    const gridElements = await this.page.locator('.grid').count();
    const flexElements = await this.page.locator('.flex').count();
    
    if (gridElements === 0 && flexElements === 0) {
      this.issues.push({
        type: 'minor',
        element: 'Layout system',
        issue: 'No modern layout systems detected',
        suggestion: 'Consider using CSS Grid or Flexbox for better responsiveness',
        score: 2
      });
    }

    // Reset to desktop
    await this.page.setViewportSize({ width: 1920, height: 1080 });
    await this.page.waitForTimeout(500);
    
    console.log(`📱 Responsiveness: Grid elements: ${gridElements}, Flex elements: ${flexElements}`);
  }

  async evaluateAccessibility() {
    console.log('🔍 Evaluating accessibility...');
    
    // Check for alt attributes on images
    const images = await this.page.locator('img').count();
    const imagesWithAlt = await this.page.locator('img[alt]').count();
    
    if (images > 0 && imagesWithAlt < images) {
      this.issues.push({
        type: 'major',
        element: 'Images',
        issue: `${images - imagesWithAlt} images missing alt attributes`,
        suggestion: 'Add descriptive alt attributes to all images',
        score: 5
      });
    }

    // Check for proper button/link labeling
    const buttons = await this.page.locator('button').count();
    // const buttonsWithAria = await this.page.locator('button[aria-label], button[title]').count();
    
    // Check for focus indicators
    await this.page.keyboard.press('Tab');
    const focusedElement = await this.page.locator(':focus').count();
    
    if (focusedElement === 0) {
      this.issues.push({
        type: 'major',
        element: 'Interactive elements',
        issue: 'No visible focus indicators detected',
        suggestion: 'Add proper focus styles for keyboard navigation',
        score: 6
      });
    }

    console.log(`♿ Accessibility: Images: ${imagesWithAlt}/${images}, Buttons: ${buttons}`);
  }

  async evaluatePerformance() {
    console.log('🔍 Evaluating performance indicators...');
    
    // Measure loading time
    const startTime = Date.now();
    await this.page.waitForLoadState('networkidle');
    const loadTime = Date.now() - startTime;
    
    if (loadTime > 3000) {
      this.issues.push({
        type: 'major',
        element: 'Page loading',
        issue: `Slow page load time (${loadTime}ms)`,
        suggestion: 'Optimize images, reduce bundle size, or implement lazy loading',
        score: 7
      });
    } else if (loadTime > 1000) {
      this.issues.push({
        type: 'minor',
        element: 'Page loading',
        issue: `Moderate page load time (${loadTime}ms)`,
        suggestion: 'Consider optimizing for faster loading',
        score: 3
      });
    }

    // Check for large images
    const images = await this.page.locator('img').all();
    for (const img of images) {
      const src = await img.getAttribute('src');
      if (src && !src.startsWith('data:')) {
        // This is a simplified check - in real scenarios, you'd check actual file sizes
        console.log(`🖼️ Found image: ${src}`);
      }
    }

    console.log(`⚡ Performance: Load time: ${loadTime}ms`);
  }

  async evaluateUsability() {
    console.log('🔍 Evaluating usability...');
    
    // Check for loading states
    // const loadingElements = await this.page.locator('*[class*="loading"], *[class*="spinner"]').count();
    
    // Check for error handling
    // const errorElements = await this.page.locator('*[class*="error"], *[class*="alert"]').count();
    
    // Check for interactive feedback
    const hoverElements = await this.page.locator('*[class*="hover:"]').count();
    
    if (hoverElements < 5) {
      this.issues.push({
        type: 'minor',
        element: 'Interactive elements',
        issue: 'Limited hover effects detected',
        suggestion: 'Add hover states to improve user feedback',
        score: 2
      });
    }

    // Check for clear navigation
    const navElements = await this.page.locator('nav, *[role="navigation"]').count();
    
    if (navElements === 0) {
      this.issues.push({
        type: 'minor',
        element: 'Navigation',
        issue: 'No clear navigation structure detected',
        suggestion: 'Add proper navigation landmarks for better UX',
        score: 3
      });
    }

    console.log(`🎯 Usability: Hover effects: ${hoverElements}, Navigation: ${navElements}`);
  }

  async evaluateContent() {
    console.log('🔍 Evaluating content quality...');
    
    // Check for empty states
    const emptyTables = await this.page.locator('table tbody:empty, table tbody:not(:has(tr))').count();
    if (emptyTables > 0) {
      this.issues.push({
        type: 'minor',
        element: 'Data tables',
        issue: `${emptyTables} empty tables detected`,
        suggestion: 'Add empty state messages or placeholder content',
        score: 2
      });
    }

    // Check for translation keys instead of actual text
    const translationKeys = await this.page.locator('*:has-text("infrastructure.storage")').count();
    if (translationKeys > 0) {
      this.issues.push({
        type: 'critical',
        element: 'Text content',
        issue: `${translationKeys} untranslated text elements found`,
        suggestion: 'Ensure all translation keys are properly resolved',
        score: 8
      });
    }

    console.log(`📝 Content: Empty tables: ${emptyTables}, Translation keys: ${translationKeys}`);
  }

  calculateScore(): number {
    const totalPossibleScore = 100;
    const totalDeductions = this.issues.reduce((sum, issue) => sum + issue.score, 0);
    return Math.max(0, totalPossibleScore - totalDeductions);
  }

  generateReport(): string {
    const score = this.calculateScore();
    const criticalIssues = this.issues.filter(i => i.type === 'critical');
    const majorIssues = this.issues.filter(i => i.type === 'major');
    const minorIssues = this.issues.filter(i => i.type === 'minor');

    let rating = 'Excellent';
    if (score < 60) rating = 'Poor';
    else if (score < 70) rating = 'Fair';
    else if (score < 80) rating = 'Good';
    else if (score < 90) rating = 'Very Good';

    return `
🏆 **UI EVALUATION REPORT**
==========================

📊 **Overall Score: ${score}/100 (${rating})**

📈 **Issues Summary:**
- 🔴 Critical: ${criticalIssues.length}
- 🟡 Major: ${majorIssues.length}  
- 🟢 Minor: ${minorIssues.length}

📋 **Detailed Issues:**

${this.issues.map(issue => `
${issue.type === 'critical' ? '🔴' : issue.type === 'major' ? '🟡' : '🟢'} **${issue.type.toUpperCase()}** (Impact: ${issue.score}/10)
Element: ${issue.element}
Issue: ${issue.issue}
Suggestion: ${issue.suggestion}
`).join('\n')}

🎯 **Recommendations:**
${criticalIssues.length > 0 ? '- Fix critical issues immediately for basic functionality' : ''}
${majorIssues.length > 0 ? '- Address major issues to improve user experience' : ''}
${minorIssues.length > 0 ? '- Consider minor improvements for polish' : ''}

✨ **Overall Assessment:**
${score >= 90 ? 'Excellent UI with minor room for improvement' :
  score >= 80 ? 'Very good UI with some areas for enhancement' :
  score >= 70 ? 'Good UI that would benefit from addressing major issues' :
  score >= 60 ? 'Fair UI requiring significant improvements' :
  'Poor UI needing major overhaul'}
`;
  }
}

test('Storage Dashboard UI Evaluation', async ({ page }) => {
  console.log('🚀 Starting Storage Dashboard UI Evaluation...');
  
  // Navigate to the storage dashboard
  await page.goto('/infrastructure/storage');
  
  // Wait for the page to fully load
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000); // Allow for any animations/transitions
  
  // Take a screenshot for reference
  await page.screenshot({ path: 'tests/storage-dashboard-full.png', fullPage: true });
  
  // Initialize evaluator
  const evaluator = new UIEvaluator(page);
  
  // Run all evaluations
  await evaluator.evaluateLayout();
  await evaluator.evaluateTypography();
  await evaluator.evaluateColors();
  await evaluator.evaluateResponsiveness();
  await evaluator.evaluateAccessibility();
  await evaluator.evaluatePerformance();
  await evaluator.evaluateUsability();
  await evaluator.evaluateContent();
  
  // Generate and display report
  const report = evaluator.generateReport();
  console.log(report);
  
  // Write report to file (using Playwright's test.info() for artifacts)
  await test.info().attach('ui-evaluation-report.md', {
    body: report,
    contentType: 'text/markdown'
  });
  
  console.log('📄 Report attached to test artifacts');
  console.log('📸 Screenshot saved to: tests/storage-dashboard-full.png');
  
  // Assert that we have a reasonable score
  const score = evaluator.calculateScore();
  expect(score).toBeGreaterThan(50); // Minimum acceptable score
  
  console.log('✅ UI Evaluation Complete!');
});