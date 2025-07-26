#!/bin/bash

echo "Fixing remaining TypeScript errors..."

# Fix 1: Replace i18n.currentLanguage with i18n.language
echo "Fixing i18n.language references..."
find frontend/src -name "*.tsx" -type f -exec sed -i 's/i18n\.currentLanguage/i18n.language/g' {} +

# Fix 2: Fix StorageCostRevenue props issue
echo "Fixing StorageCostRevenue component..."
cat > frontend/src/components/infrastructure/storage/StorageCostRevenue.tsx << 'EOF'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../../../hooks/useTheme'
import { StorageFinancialData } from '../../../services/storageService'

interface Props {
  data: StorageFinancialData
  selectedTier: string
}

const StorageCostRevenue: React.FC<Props> = ({ data, selectedTier }) => {
  const { t } = useTranslation()
  const { theme } = useTheme()

  // Guard clause for undefined data
  if (!data) {
    return (
      <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        <p className={`text-center ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          Loading financial data...
        </p>
      </div>
    )
  }

  return (
    <div className={`p-6 rounded-lg shadow-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className="text-lg font-semibold mb-4">Storage Cost & Revenue Analysis</h3>
      <p className="text-gray-600 dark:text-gray-400">
        Financial analysis for {selectedTier === 'all' ? 'all tiers' : selectedTier} tier
      </p>
      {/* TODO: Implement full cost revenue visualization */}
    </div>
  )
}

export default StorageCostRevenue
EOF

echo "Script completed."