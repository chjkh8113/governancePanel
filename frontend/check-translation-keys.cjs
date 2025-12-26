const fs = require('fs');
const path = require('path');

// Read translation files
const enTranslations = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/locales/en/common.json'), 'utf8'));
const faTranslations = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/locales/fa/common.json'), 'utf8'));

// Check revenue.comparative keys
console.log('English revenue.comparative keys:');
console.log(JSON.stringify(enTranslations.revenue.comparative, null, 2));

console.log('\nPersian revenue.comparative keys:');
console.log(JSON.stringify(faTranslations.revenue.comparative, null, 2));

// Check specific keys
const keysToCheck = ['insights', 'bestPerforming', 'strongYearGrowth', 'overallTrend', 'outOf', 'periodsPositive'];

console.log('\nChecking specific keys:');
keysToCheck.forEach(key => {
  const enValue = enTranslations.revenue.comparative[key];
  const faValue = faTranslations.revenue.comparative[key];
  console.log(`${key}:`);
  console.log(`  EN: ${enValue}`);
  console.log(`  FA: ${faValue}`);
  console.log(`  ${faValue && faValue !== enValue ? '✅' : '❌'} Translated\n`);
});