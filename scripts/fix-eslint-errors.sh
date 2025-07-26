#!/bin/bash

echo "Fixing ESLint errors for CI/CD..."

# Fix unused 't' in StorageCostRevenue.tsx
echo "Fixing StorageCostRevenue unused 't'..."
sed -i 's/const { t } = useTranslation()/\/\/ const { t } = useTranslation() \/\/ TODO: implement translations/' frontend/src/components/infrastructure/storage/StorageCostRevenue.tsx

# Fix unused imports in traffic components
echo "Fixing unused useTranslation imports in traffic components..."
traffic_files=(
    "BillingRevenueAssurance"
    "CompetitiveIntelligenceMarket"
    "ContentApplicationIntelligence"
    "NetworkCostOptimization"
    "NetworkPerformanceBusinessImpact"
    "PeeringTransitOptimization"
    "RegionalInternationalTraffic"
)

for file in "${traffic_files[@]}"; do
    filepath="frontend/src/components/infrastructure/traffic/${file}.tsx"
    if [ -f "$filepath" ]; then
        # Comment out the import instead of removing it
        sed -i "s/import { useTranslation } from 'react-i18next'/\/\/ import { useTranslation } from 'react-i18next' \/\/ TODO: implement translations/" "$filepath"
    fi
done

# Fix unused 't' in specific files
echo "Fixing unused 't' variables..."
sed -i "s/const { t } = useTranslation()/\/\/ const { t } = useTranslation() \/\/ TODO: implement translations/" frontend/src/components/infrastructure/traffic/DDoSSecurityAnalytics.tsx
sed -i "s/const { t } = useTranslation()/\/\/ const { t } = useTranslation() \/\/ TODO: implement translations/" frontend/src/components/infrastructure/traffic/QoSExecutiveMetrics.tsx

# Fix 'any' type warnings by replacing with proper types
echo "Fixing TypeScript 'any' types..."

# Fix InfrastructureCapacity.tsx
sed -i 's/onChange={(e: any)/onChange={(e: React.ChangeEvent<HTMLSelectElement>)/' frontend/src/components/infrastructure/InfrastructureCapacity.tsx

# Fix DataCenterOverview.tsx  
sed -i 's/value as any/value as string/' frontend/src/components/infrastructure/DataCenterOverview.tsx

# Fix EnvironmentalMonitoring.tsx
sed -i 's/onChange={(e: any)/onChange={(e: React.ChangeEvent<HTMLSelectElement>)/' frontend/src/components/infrastructure/EnvironmentalMonitoring.tsx

# Fix CostEfficiency.tsx
sed -i 's/onChange={(e: any)/onChange={(e: React.ChangeEvent<HTMLSelectElement>)/' frontend/src/components/infrastructure/CostEfficiency.tsx

# Fix PowerCoolingMonitoring.tsx
sed -i 's/as any/as "line" | "bar"/' frontend/src/components/infrastructure/PowerCoolingMonitoring.tsx

# Fix server components
sed -i 's/as any/as string/' frontend/src/components/infrastructure/servers/PerformanceAnalytics.tsx
sed -i 's/as any/as string/' frontend/src/components/infrastructure/servers/ServerMonitoring.tsx

echo "ESLint fixes completed!"