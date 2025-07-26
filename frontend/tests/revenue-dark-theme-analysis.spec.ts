import { test } from '@playwright/test'

test.describe('Revenue Page Dark Theme Analysis', () => {
  test('analyze dark theme on revenue page', async ({ page }) => {
    // Navigate to revenue page
    await page.goto('http://localhost:3008/main-menu/revenue', { waitUntil: 'networkidle' })
    
    // Wait for the page to fully load
    await page.waitForTimeout(2000)
    
    // Set dark theme using the correct localStorage key
    await page.evaluate(() => {
      localStorage.setItem('saas-dashboard-theme', 'dark')
    })
    
    // Reload to apply theme
    await page.reload({ waitUntil: 'networkidle' })
    await page.waitForTimeout(2000)
    
    // Verify dark class is applied
    await page.waitForFunction(() => {
      return document.documentElement.classList.contains('dark')
    })
    
    // Take screenshot
    await page.screenshot({ 
      path: 'tests/revenue-dark-theme.png', 
      fullPage: true 
    })
    
    // Analyze contrast ratios
    const contrastIssues = await page.evaluate(() => {
      const issues = []
      
      // Get all text elements
      const elements = document.querySelectorAll('*')
      
      elements.forEach(el => {
        const styles = window.getComputedStyle(el)
        const color = styles.color
        const bgColor = styles.backgroundColor
        
        // Skip if no text content
        if (!el.textContent?.trim()) return
        
        // Parse RGB values
        const parseRGB = (rgb: string) => {
          const match = rgb.match(/\d+/g)
          if (!match) return null
          return { r: parseInt(match[0]), g: parseInt(match[1]), b: parseInt(match[2]) }
        }
        
        const textColor = parseRGB(color)
        const backgroundColor = parseRGB(bgColor)
        
        if (!textColor || !backgroundColor) return
        
        // Calculate relative luminance
        const getLuminance = (c: {r: number, g: number, b: number}) => {
          const [r, g, b] = [c.r, c.g, c.b].map(val => {
            val = val / 255
            return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4)
          })
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        
        const textLum = getLuminance(textColor)
        const bgLum = getLuminance(backgroundColor)
        
        // Calculate contrast ratio
        const contrast = (Math.max(textLum, bgLum) + 0.05) / (Math.min(textLum, bgLum) + 0.05)
        
        // WCAG AA requires 4.5:1 for normal text, 3:1 for large text
        const fontSize = parseFloat(styles.fontSize)
        const fontWeight = styles.fontWeight
        const isLargeText = fontSize >= 18 || (fontSize >= 14 && fontWeight === 'bold')
        const requiredContrast = isLargeText ? 3 : 4.5
        
        if (contrast < requiredContrast && el.textContent.trim().length > 0) {
          issues.push({
            element: el.tagName,
            text: el.textContent.trim().substring(0, 50),
            contrast: contrast.toFixed(2),
            required: requiredContrast,
            color: color,
            backgroundColor: bgColor,
            fontSize: fontSize + 'px',
            selector: el.className || el.id || el.tagName
          })
        }
      })
      
      return issues
    })
    
    // Check for common dark theme issues
    const darkThemeIssues = await page.evaluate(() => {
      const issues = []
      
      // Check for elements with poor visibility
      const elements = document.querySelectorAll('*')
      elements.forEach(el => {
        const styles = window.getComputedStyle(el)
        
        // Check for white/light backgrounds in dark mode
        if (styles.backgroundColor.includes('255, 255, 255') || 
            styles.backgroundColor.includes('248, 249, 250') ||
            styles.backgroundColor.includes('243, 244, 246')) {
          issues.push({
            type: 'light-background',
            element: el.tagName,
            selector: el.className || el.id || el.tagName,
            backgroundColor: styles.backgroundColor
          })
        }
        
        // Check for hard-to-read gray text
        const color = styles.color
        if (color.includes('156, 163, 175') || // gray-400
            color.includes('107, 114, 128')) { // gray-500
          issues.push({
            type: 'low-contrast-text',
            element: el.tagName,
            selector: el.className || el.id || el.tagName,
            color: color
          })
        }
      })
      
      return issues
    })
    
    // Score content quality
    const contentQuality = await page.evaluate(() => {
      const scores = {
        contrast: 0,
        readability: 0,
        consistency: 0,
        aesthetics: 0
      }
      
      // Check contrast score
      const bgColor = window.getComputedStyle(document.body).backgroundColor
      const isDarkBg = bgColor.includes('17, 24, 39') || bgColor.includes('31, 41, 55')
      scores.contrast = isDarkBg ? 70 : 30
      
      // Check readability (font sizes, line heights)
      const texts = document.querySelectorAll('p, span, div, h1, h2, h3, h4, h5, h6')
      let readableCount = 0
      texts.forEach(el => {
        const styles = window.getComputedStyle(el)
        const fontSize = parseFloat(styles.fontSize)
        const lineHeight = parseFloat(styles.lineHeight)
        if (fontSize >= 14 && lineHeight >= fontSize * 1.4) {
          readableCount++
        }
      })
      scores.readability = Math.min((readableCount / texts.length) * 100, 100)
      
      // Check consistency (dark theme classes)
      const darkClasses = document.querySelectorAll('[class*="dark:"]')
      scores.consistency = Math.min((darkClasses.length / 50) * 100, 100)
      
      // Overall aesthetics
      scores.aesthetics = (scores.contrast + scores.readability + scores.consistency) / 3
      
      return {
        scores,
        totalScore: Math.round((scores.contrast + scores.readability + scores.consistency + scores.aesthetics) / 4)
      }
    })
    
    // Generate report
    console.log('=== Revenue Page Dark Theme Analysis Report ===')
    console.log('\\nContrast Issues Found:', contrastIssues.length)
    contrastIssues.slice(0, 5).forEach(issue => {
      console.log(`- ${issue.element}: "${issue.text}" - Contrast: ${issue.contrast} (Required: ${issue.required})`)
    })
    
    console.log('\\nDark Theme Issues:', darkThemeIssues.length)
    darkThemeIssues.slice(0, 5).forEach(issue => {
      console.log(`- ${issue.type} in ${issue.element}.${issue.selector}`)
    })
    
    console.log('\\nContent Quality Scores:')
    console.log('- Contrast:', contentQuality.scores.contrast + '/100')
    console.log('- Readability:', Math.round(contentQuality.scores.readability) + '/100')
    console.log('- Consistency:', Math.round(contentQuality.scores.consistency) + '/100')
    console.log('- Aesthetics:', Math.round(contentQuality.scores.aesthetics) + '/100')
    console.log('- Total Score:', contentQuality.totalScore + '/100')
    
    // Save analysis results
    await page.evaluate((results) => {
      console.log('Full Analysis Results:', JSON.stringify(results, null, 2))
    }, { contrastIssues, darkThemeIssues, contentQuality })
    
    // Output detailed report
    console.log('\\n=== DETAILED ISSUES TO FIX ===')
    
    // Group contrast issues by type
    const groupedIssues = contrastIssues.reduce((acc, issue) => {
      const key = `${issue.element} - ${issue.color} on ${issue.backgroundColor}`
      if (!acc[key]) {
        acc[key] = []
      }
      acc[key].push(issue)
      return acc
    }, {} as Record<string, typeof contrastIssues>)
    
    console.log('\\nTop Contrast Issues to Fix:')
    Object.entries(groupedIssues).slice(0, 10).forEach(([key, issues]) => {
      console.log(`\\n${key} (${issues.length} occurrences)`)
      console.log(`  Contrast: ${issues[0].contrast}, Required: ${issues[0].required}`)
      console.log(`  Example: "${issues[0].text}"`)
    })
    
    console.log('\\n=== RECOMMENDATIONS ===')
    if (contentQuality.totalScore < 60) {
      console.log('1. Fix contrast issues in text elements')
      console.log('2. Ensure all backgrounds use dark theme colors')
      console.log('3. Check hover states maintain proper contrast')
      console.log('4. Verify form inputs have proper dark theme styles')
    }
    
    // Don't fail the test, just report
    console.log(`\\n✅ Revenue page dark theme analysis complete. Score: ${contentQuality.totalScore}/100`)
  })
})