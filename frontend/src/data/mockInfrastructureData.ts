export interface DataCenter {
  id: string
  name: string
  location: string
  status: 'operational' | 'warning' | 'critical'
  coordinates: {
    lat: number
    lng: number
  }
  capacity: {
    totalRacks: number
    usedRacks: number
    totalServers: number
    activeServers: number
    powerCapacity: number // kW
    powerUsage: number // kW
    coolingCapacity: number // tons
    coolingUsage: number // tons
  }
  network: {
    bandwidth: number // Gbps
    utilization: number // percentage
    latency: number // ms
    connections: number
  }
  environmental: {
    temperature: number // Celsius
    humidity: number // percentage
    airPressure: number // Pa
    waterLeakDetected: boolean
  }
  power: {
    totalConsumption: number // kW
    pue: number // Power Usage Effectiveness
    upsStatus: 'normal' | 'battery' | 'bypass' | 'offline'
    batteryHealth: number // percentage
    generatorStatus: 'standby' | 'running' | 'maintenance' | 'offline'
    redundancyLevel: 'N' | 'N+1' | '2N' | '2N+1'
  }
  security: {
    accessLogsToday: number
    activeVisitors: number
    securityAlerts: number
    complianceScore: number // percentage
  }
  assets: {
    totalAssets: number
    warrantyExpiringSoon: number
    maintenanceDue: number
    endOfLife: number
  }
  costs: {
    monthlyPower: number
    monthlyCooling: number
    monthlyMaintenance: number
    monthlyStaff: number
    costPerRack: number
    costPerKw: number
  }
}

export const mockDataCenters: DataCenter[] = [
  {
    id: 'dc1',
    name: 'Tehran DC1',
    location: 'Tehran, Iran',
    status: 'operational',
    coordinates: {
      lat: 35.6892,
      lng: 51.3890
    },
    capacity: {
      totalRacks: 500,
      usedRacks: 380,
      totalServers: 5000,
      activeServers: 4200,
      powerCapacity: 2000,
      powerUsage: 1650,
      coolingCapacity: 800,
      coolingUsage: 680
    },
    network: {
      bandwidth: 100,
      utilization: 75,
      latency: 2.5,
      connections: 1250
    },
    environmental: {
      temperature: 22.5,
      humidity: 45,
      airPressure: 101325,
      waterLeakDetected: false
    },
    power: {
      totalConsumption: 1650,
      pue: 1.4,
      upsStatus: 'normal',
      batteryHealth: 95,
      generatorStatus: 'standby',
      redundancyLevel: '2N'
    },
    security: {
      accessLogsToday: 156,
      activeVisitors: 12,
      securityAlerts: 2,
      complianceScore: 98
    },
    assets: {
      totalAssets: 8500,
      warrantyExpiringSoon: 120,
      maintenanceDue: 45,
      endOfLife: 85
    },
    costs: {
      monthlyPower: 125000,
      monthlyCooling: 45000,
      monthlyMaintenance: 35000,
      monthlyStaff: 85000,
      costPerRack: 580,
      costPerKw: 75
    }
  },
  {
    id: 'dc2',
    name: 'Isfahan DC2',
    location: 'Isfahan, Iran',
    status: 'warning',
    coordinates: {
      lat: 32.6546,
      lng: 51.6680
    },
    capacity: {
      totalRacks: 300,
      usedRacks: 280,
      totalServers: 3000,
      activeServers: 2850,
      powerCapacity: 1500,
      powerUsage: 1420,
      coolingCapacity: 600,
      coolingUsage: 580
    },
    network: {
      bandwidth: 50,
      utilization: 88,
      latency: 3.2,
      connections: 850
    },
    environmental: {
      temperature: 24.1,
      humidity: 42,
      airPressure: 101200,
      waterLeakDetected: false
    },
    power: {
      totalConsumption: 1420,
      pue: 1.5,
      upsStatus: 'battery',
      batteryHealth: 82,
      generatorStatus: 'running',
      redundancyLevel: 'N+1'
    },
    security: {
      accessLogsToday: 98,
      activeVisitors: 8,
      securityAlerts: 5,
      complianceScore: 94
    },
    assets: {
      totalAssets: 5200,
      warrantyExpiringSoon: 200,
      maintenanceDue: 78,
      endOfLife: 156
    },
    costs: {
      monthlyPower: 98000,
      monthlyCooling: 38000,
      monthlyMaintenance: 42000,
      monthlyStaff: 65000,
      costPerRack: 810,
      costPerKw: 85
    }
  },
  {
    id: 'dc3',
    name: 'Mashhad DC3',
    location: 'Mashhad, Iran',
    status: 'operational',
    coordinates: {
      lat: 36.2605,
      lng: 59.6168
    },
    capacity: {
      totalRacks: 200,
      usedRacks: 120,
      totalServers: 2000,
      activeServers: 1200,
      powerCapacity: 1000,
      powerUsage: 620,
      coolingCapacity: 400,
      coolingUsage: 250
    },
    network: {
      bandwidth: 40,
      utilization: 55,
      latency: 2.8,
      connections: 420
    },
    environmental: {
      temperature: 21.8,
      humidity: 48,
      airPressure: 101400,
      waterLeakDetected: false
    },
    power: {
      totalConsumption: 620,
      pue: 1.35,
      upsStatus: 'normal',
      batteryHealth: 98,
      generatorStatus: 'standby',
      redundancyLevel: '2N+1'
    },
    security: {
      accessLogsToday: 65,
      activeVisitors: 5,
      securityAlerts: 0,
      complianceScore: 99
    },
    assets: {
      totalAssets: 3200,
      warrantyExpiringSoon: 45,
      maintenanceDue: 22,
      endOfLife: 38
    },
    costs: {
      monthlyPower: 52000,
      monthlyCooling: 22000,
      monthlyMaintenance: 18000,
      monthlyStaff: 45000,
      costPerRack: 685,
      costPerKw: 65
    }
  }
]

// Mock real-time sensor data
export const generateSensorData = (dataCenter: DataCenter) => {
  return {
    temperature: dataCenter.environmental.temperature + (Math.random() - 0.5) * 2,
    humidity: dataCenter.environmental.humidity + (Math.random() - 0.5) * 5,
    powerUsage: dataCenter.power.totalConsumption + (Math.random() - 0.5) * 50,
    networkTraffic: dataCenter.network.utilization + (Math.random() - 0.5) * 10,
    timestamp: new Date().toISOString()
  }
}

// Mock historical data generator
export const generateHistoricalData = (metric: string, days: number = 7) => {
  const data = []
  const now = new Date()
  
  for (let i = days * 24; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
    let value = 0
    
    switch (metric) {
      case 'temperature':
        value = 22 + Math.sin(i / 4) * 2 + (Math.random() - 0.5)
        break
      case 'power':
        value = 1500 + Math.sin(i / 12) * 200 + (Math.random() - 0.5) * 100
        break
      case 'network':
        value = 70 + Math.sin(i / 6) * 15 + (Math.random() - 0.5) * 10
        break
      default:
        value = 50 + (Math.random() - 0.5) * 20
    }
    
    data.push({
      timestamp: timestamp.toISOString(),
      value: Math.max(0, value)
    })
  }
  
  return data
}