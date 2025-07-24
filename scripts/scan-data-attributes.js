#!/usr/bin/env node

/**
 * Script to scan the codebase for data attributes usage
 * Helps maintain the Data Attributes System documentation
 */

const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Configuration
const config = {
  pagesDir: 'frontend/src/pages',
  componentsDir: 'frontend/src/components',
  patterns: {
    dataAttrs: /dataAttrs\s*\(\s*{([^}]+)}\s*\)/g,
    dataPage: /data-page\s*[:=]\s*["']([^"']+)["']/g,
    dataSection: /data-section\s*[:=]\s*["']([^"']+)["']/g,
    dataElement: /data-element\s*[:=]\s*["']([^"']+)["']/g,
    dataAction: /data-action\s*[:=]\s*["']([^"']+)["']/g,
    dataField: /data-field\s*[:=]\s*["']([^"']+)["']/g,
    dataList: /data-list\s*[:=]\s*["']([^"']+)["']/g
  }
};

// Find all TypeScript/React files
function findFiles(directory) {
  return glob.sync(`${directory}/**/*.{ts,tsx}`, {
    ignore: ['**/node_modules/**', '**/__tests__/**', '**/*.test.*']
  });
}

// Extract data attributes from file content
function extractDataAttributes(content, filePath) {
  const attributes = {
    file: filePath,
    imports: false,
    dataAttrs: [],
    attributes: {}
  };

  // Check if file imports dataAttrs
  if (content.includes('import') && content.includes('dataAttrs')) {
    attributes.imports = true;
  }

  // Extract dataAttrs usage
  let match;
  while ((match = config.patterns.dataAttrs.exec(content)) !== null) {
    const attrsContent = match[1];
    const attrs = {};
    
    // Parse attribute content
    const pairs = attrsContent.match(/(\w+)\s*:\s*(['"`][^'"`]+['"`]|\w+)/g);
    if (pairs) {
      pairs.forEach(pair => {
        const [key, value] = pair.split(':').map(s => s.trim());
        attrs[key] = value.replace(/['"`]/g, '');
      });
    }
    
    attributes.dataAttrs.push(attrs);
  }

  // Extract individual data-* attributes
  Object.entries(config.patterns).forEach(([key, pattern]) => {
    if (key !== 'dataAttrs') {
      const matches = [];
      let match;
      while ((match = pattern.exec(content)) !== null) {
        matches.push(match[1]);
      }
      if (matches.length > 0) {
        attributes.attributes[key] = matches;
      }
    }
  });

  return attributes;
}

// Get route from file path
function getRoute(filePath) {
  const routes = {
    'HomePage.tsx': '/home',
    'TopCustomersDashboard.tsx': '/main-menu/top-customers',
    'RevenueDashboard.tsx': '/main-menu/revenue',
    'CustomerAnalyticsDashboard.tsx': '/main-menu/customers',
    'ServicesDashboard.tsx': '/main-menu/services',
    'SalesDashboard.tsx': '/main-menu/sales',
    'TotalRevenueDashboard.tsx': '/main-menu/total-revenue',
    'CurrentStatusHistoricalReports.tsx': '/main-menu/current-status-historical-reports'
  };
  
  const fileName = path.basename(filePath);
  return routes[fileName] || 'Unknown';
}

// Main function
function scanDataAttributes() {
  console.log('Scanning for Data Attributes...\n');
  
  // Scan pages
  console.log('## Pages\n');
  const pageFiles = findFiles(config.pagesDir);
  const pageResults = [];
  
  pageFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const attributes = extractDataAttributes(content, file);
    
    if (attributes.imports || Object.keys(attributes.attributes).length > 0) {
      const route = getRoute(file);
      const fileName = path.basename(file);
      
      console.log(`### ${fileName}`);
      console.log(`Route: ${route}`);
      console.log(`Imports dataAttrs: ${attributes.imports ? 'Yes' : 'No'}`);
      
      if (attributes.dataAttrs.length > 0) {
        console.log('DataAttrs usage:');
        attributes.dataAttrs.forEach(attrs => {
          console.log(`  - ${JSON.stringify(attrs)}`);
        });
      }
      
      if (Object.keys(attributes.attributes).length > 0) {
        console.log('Data attributes found:');
        Object.entries(attributes.attributes).forEach(([key, values]) => {
          console.log(`  - ${key}: ${values.join(', ')}`);
        });
      }
      
      console.log('');
      pageResults.push({ file: fileName, route, ...attributes });
    }
  });
  
  // Scan components
  console.log('\n## Components with Data Attributes\n');
  const componentFiles = findFiles(config.componentsDir);
  const componentResults = [];
  
  componentFiles.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    const attributes = extractDataAttributes(content, file);
    
    if (attributes.imports || attributes.dataAttrs.length > 0) {
      const fileName = path.relative('frontend/src/components', file);
      
      console.log(`### ${fileName}`);
      console.log(`Imports dataAttrs: ${attributes.imports ? 'Yes' : 'No'}`);
      
      if (attributes.dataAttrs.length > 0) {
        console.log('DataAttrs usage:');
        attributes.dataAttrs.forEach(attrs => {
          console.log(`  - ${JSON.stringify(attrs)}`);
        });
      }
      
      console.log('');
      componentResults.push({ file: fileName, ...attributes });
    }
  });
  
  // Summary
  console.log('\n## Summary\n');
  console.log(`Total pages scanned: ${pageFiles.length}`);
  console.log(`Pages with data attributes: ${pageResults.length}`);
  console.log(`Total components scanned: ${componentFiles.length}`);
  console.log(`Components with data attributes: ${componentResults.length}`);
  
  // Generate markdown report
  generateMarkdownReport(pageResults, componentResults);
}

// Generate markdown report
function generateMarkdownReport(pages, components) {
  const reportPath = 'doc/das-scan-report.md';
  let report = '# Data Attributes System Scan Report\n\n';
  report += `Generated on: ${new Date().toISOString()}\n\n`;
  
  report += '## Pages with Data Attributes\n\n';
  pages.forEach(page => {
    report += `### ${page.file}\n`;
    report += `- **Route**: ${page.route}\n`;
    report += `- **Imports dataAttrs**: ${page.imports ? 'Yes' : 'No'}\n`;
    
    if (page.dataAttrs.length > 0) {
      report += '- **DataAttrs usage**:\n';
      page.dataAttrs.forEach(attrs => {
        Object.entries(attrs).forEach(([key, value]) => {
          report += `  - \`${key}="${value}"\`\n`;
        });
      });
    }
    report += '\n';
  });
  
  report += '## Components with Data Attributes\n\n';
  components.forEach(component => {
    report += `### ${component.file}\n`;
    if (component.dataAttrs.length > 0) {
      report += '- **DataAttrs usage**:\n';
      component.dataAttrs.forEach(attrs => {
        Object.entries(attrs).forEach(([key, value]) => {
          report += `  - \`${key}="${value}"\`\n`;
        });
      });
    }
    report += '\n';
  });
  
  fs.writeFileSync(reportPath, report);
  console.log(`\nDetailed report saved to: ${reportPath}`);
}

// Check if glob is installed
try {
  require.resolve('glob');
  scanDataAttributes();
} catch (e) {
  console.error('Error: glob package not found.');
  console.log('Please install it first: npm install --save-dev glob');
  process.exit(1);
}