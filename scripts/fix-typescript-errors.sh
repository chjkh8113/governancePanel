#!/bin/bash

echo "Fixing TypeScript errors..."

# Fix 1: Replace all occurrences of { language } with { currentLanguage }
echo "Fixing language property references..."
find frontend/src -name "*.tsx" -type f -exec sed -i 's/const { language }/const { currentLanguage }/g' {} +
find frontend/src -name "*.tsx" -type f -exec sed -i 's/language === '\''fa'\''/currentLanguage === '\''fa'\''/g' {} +
find frontend/src -name "*.tsx" -type f -exec sed -i 's/language === "fa"/currentLanguage === "fa"/g' {} +

# Fix 2: Remove unused React imports
echo "Removing unused React imports..."
find frontend/src -name "*.tsx" -type f -exec sed -i '/^import React from '\''react'\''/d' {} +
find frontend/src -name "*.tsx" -type f -exec sed -i '/^import React from "react"/d' {} +

# Fix 3: Add missing exports to mockServerData
echo "Adding missing exports to mockServerData..."
cat >> frontend/src/data/mockServerData.ts << 'EOF'

// Additional type exports
export interface CapacityProjection {
  month: string
  cpu: number
  memory: number
  storage: number
  network: number
}

export interface FailurePrediction {
  serverId: string
  component: string
  probability: number
  timeToFailure: number
  severity: 'low' | 'medium' | 'high' | 'critical'
  recommendedAction: string
}

export interface MaintenanceTask {
  id: string
  serverId: string
  type: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue'
  scheduledDate: string
  estimatedDuration: number
  assignedTo: string
  description: string
}

export interface PerformanceMetrics {
  timestamp: string
  cpu: number
  memory: number
  disk: number
  network: number
  latency: number
  errorRate: number
}

export interface RemoteManagementInfo {
  serverId: string
  ipmiEnabled: boolean
  ipmiVersion: string
  powerStatus: 'on' | 'off' | 'standby'
  temperature: number
  fanSpeed: number[]
  voltage: number[]
  lastAccess: string
  alerts: string[]
}

export interface ConfigChange {
  id: string
  serverId: string
  timestamp: string
  type: string
  oldValue: string
  newValue: string
  status: 'pending' | 'applied' | 'failed' | 'rolled_back'
  user: string
  risk: 'low' | 'medium' | 'high'
}
EOF

echo "Script completed. Run 'npm run build' to check remaining errors."