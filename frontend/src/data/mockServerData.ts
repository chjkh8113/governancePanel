export interface Server {
  id: string
  hostname: string
  ipAddress: string
  type: 'physical' | 'virtual' | 'blade' | 'storage'
  status: 'online' | 'offline' | 'maintenance' | 'warning' | 'critical'
  location: string
  rackPosition: string
  customer?: string
  specifications: {
    cpu: {
      model: string
      cores: number
      threads: number
      speed: number // GHz
      usage: number // percentage
    }
    memory: {
      total: number // GB
      used: number // GB
      type: string
      slots: number
      maxCapacity: number // GB
    }
    storage: {
      total: number // TB
      used: number // TB
      type: 'SSD' | 'HDD' | 'NVMe' | 'Hybrid'
      disks: Array<{
        id: string
        size: number // GB
        type: string
        health: 'good' | 'warning' | 'critical'
        temperature: number
      }>
    }
    network: {
      interfaces: Array<{
        id: string
        name: string
        speed: number // Gbps
        status: 'up' | 'down'
        utilization: number // percentage
        vlan?: number
      }>
    }
  }
  performance: {
    cpuUsage: number[]
    memoryUsage: number[]
    diskIO: number[]
    networkIO: number[]
    temperature: number
    powerConsumption: number // watts
  }
  hardware: {
    manufacturer: string
    model: string
    serialNumber: string
    biosVersion: string
    firmwareVersion: string
    purchaseDate: string
    warrantyExpiry: string
    lastMaintenanceDate: string
  }
  virtualization?: {
    hypervisor: 'VMware' | 'KVM' | 'Hyper-V' | 'Xen'
    vms: number
    totalVCPUs: number
    totalVMemory: number
    overcommitRatio: number
  }
  security: {
    lastPatchDate: string
    vulnerabilities: number
    complianceScore: number
    firewallEnabled: boolean
    antivirusStatus: 'active' | 'inactive' | 'outdated'
  }
  costs: {
    monthlyPower: number
    monthlyMaintenance: number
    monthlyLicense: number
    depreciationValue: number
  }
}

export const mockServers: Server[] = [
  {
    id: 'srv-001',
    hostname: 'web-prod-01',
    ipAddress: '192.168.1.10',
    type: 'physical',
    status: 'online',
    location: 'Tehran DC1',
    rackPosition: 'R12-U15',
    customer: 'TechCorp Solutions',
    specifications: {
      cpu: {
        model: 'Intel Xeon Gold 6248R',
        cores: 24,
        threads: 48,
        speed: 3.0,
        usage: 65
      },
      memory: {
        total: 256,
        used: 192,
        type: 'DDR4 ECC',
        slots: 16,
        maxCapacity: 512
      },
      storage: {
        total: 10,
        used: 6.5,
        type: 'SSD',
        disks: [
          { id: 'disk1', size: 1000, type: 'SSD', health: 'good', temperature: 38 },
          { id: 'disk2', size: 1000, type: 'SSD', health: 'good', temperature: 36 },
          { id: 'disk3', size: 2000, type: 'SSD', health: 'good', temperature: 37 },
          { id: 'disk4', size: 2000, type: 'SSD', health: 'good', temperature: 39 },
          { id: 'disk5', size: 4000, type: 'SSD', health: 'warning', temperature: 45 }
        ]
      },
      network: {
        interfaces: [
          { id: 'eth0', name: 'eth0', speed: 10, status: 'up', utilization: 75, vlan: 100 },
          { id: 'eth1', name: 'eth1', speed: 10, status: 'up', utilization: 45, vlan: 200 },
          { id: 'eth2', name: 'eth2', speed: 1, status: 'down', utilization: 0 },
          { id: 'eth3', name: 'eth3', speed: 1, status: 'up', utilization: 15, vlan: 300 }
        ]
      }
    },
    performance: {
      cpuUsage: [45, 52, 65, 58, 72, 68, 65, 60, 55, 58],
      memoryUsage: [72, 74, 75, 73, 76, 78, 75, 74, 75, 75],
      diskIO: [120, 135, 145, 130, 125, 140, 135, 130, 125, 130],
      networkIO: [850, 920, 980, 890, 870, 940, 900, 880, 860, 890],
      temperature: 65,
      powerConsumption: 450
    },
    hardware: {
      manufacturer: 'Dell',
      model: 'PowerEdge R740',
      serialNumber: 'DL-R740-2021-0845',
      biosVersion: '2.11.2',
      firmwareVersion: '4.40.00.00',
      purchaseDate: '2021-03-15',
      warrantyExpiry: '2024-03-15',
      lastMaintenanceDate: '2024-01-20'
    },
    security: {
      lastPatchDate: '2024-02-01',
      vulnerabilities: 2,
      complianceScore: 94,
      firewallEnabled: true,
      antivirusStatus: 'active'
    },
    costs: {
      monthlyPower: 280,
      monthlyMaintenance: 150,
      monthlyLicense: 450,
      depreciationValue: 8500
    }
  },
  {
    id: 'srv-002',
    hostname: 'db-prod-01',
    ipAddress: '192.168.1.20',
    type: 'physical',
    status: 'warning',
    location: 'Tehran DC1',
    rackPosition: 'R12-U17',
    customer: 'Global Finance Inc',
    specifications: {
      cpu: {
        model: 'AMD EPYC 7742',
        cores: 64,
        threads: 128,
        speed: 2.25,
        usage: 85
      },
      memory: {
        total: 512,
        used: 480,
        type: 'DDR4 ECC',
        slots: 32,
        maxCapacity: 1024
      },
      storage: {
        total: 50,
        used: 38,
        type: 'NVMe',
        disks: [
          { id: 'nvme1', size: 4000, type: 'NVMe', health: 'good', temperature: 42 },
          { id: 'nvme2', size: 4000, type: 'NVMe', health: 'good', temperature: 41 },
          { id: 'nvme3', size: 8000, type: 'NVMe', health: 'good', temperature: 43 },
          { id: 'nvme4', size: 8000, type: 'NVMe', health: 'critical', temperature: 58 },
          { id: 'ssd1', size: 16000, type: 'SSD', health: 'good', temperature: 38 },
          { id: 'ssd2', size: 10000, type: 'SSD', health: 'good', temperature: 37 }
        ]
      },
      network: {
        interfaces: [
          { id: 'eth0', name: 'eth0', speed: 25, status: 'up', utilization: 92, vlan: 150 },
          { id: 'eth1', name: 'eth1', speed: 25, status: 'up', utilization: 88, vlan: 150 },
          { id: 'eth2', name: 'eth2', speed: 10, status: 'up', utilization: 45, vlan: 250 },
          { id: 'eth3', name: 'eth3', speed: 10, status: 'up', utilization: 42, vlan: 250 }
        ]
      }
    },
    performance: {
      cpuUsage: [78, 82, 85, 88, 90, 87, 85, 83, 82, 84],
      memoryUsage: [92, 93, 94, 93, 94, 95, 94, 93, 94, 94],
      diskIO: [3200, 3500, 3800, 3400, 3300, 3600, 3500, 3400, 3300, 3450],
      networkIO: [2200, 2400, 2600, 2300, 2250, 2500, 2400, 2350, 2300, 2400],
      temperature: 72,
      powerConsumption: 680
    },
    hardware: {
      manufacturer: 'HPE',
      model: 'ProLiant DL385 Gen10 Plus',
      serialNumber: 'HP-DL385-2021-1234',
      biosVersion: 'A42 v1.60',
      firmwareVersion: '2.74',
      purchaseDate: '2021-06-20',
      warrantyExpiry: '2024-06-20',
      lastMaintenanceDate: '2024-02-05'
    },
    security: {
      lastPatchDate: '2024-01-28',
      vulnerabilities: 5,
      complianceScore: 88,
      firewallEnabled: true,
      antivirusStatus: 'active'
    },
    costs: {
      monthlyPower: 420,
      monthlyMaintenance: 250,
      monthlyLicense: 850,
      depreciationValue: 15000
    }
  },
  {
    id: 'srv-003',
    hostname: 'app-prod-02',
    ipAddress: '192.168.1.30',
    type: 'virtual',
    status: 'online',
    location: 'Tehran DC1',
    rackPosition: 'R13-U10',
    specifications: {
      cpu: {
        model: 'Virtual CPU',
        cores: 16,
        threads: 16,
        speed: 2.4,
        usage: 45
      },
      memory: {
        total: 64,
        used: 48,
        type: 'Virtual',
        slots: 0,
        maxCapacity: 128
      },
      storage: {
        total: 2,
        used: 1.2,
        type: 'SSD',
        disks: [
          { id: 'vdisk1', size: 500, type: 'SSD', health: 'good', temperature: 0 },
          { id: 'vdisk2', size: 1500, type: 'SSD', health: 'good', temperature: 0 }
        ]
      },
      network: {
        interfaces: [
          { id: 'vnet0', name: 'vnet0', speed: 10, status: 'up', utilization: 35, vlan: 100 },
          { id: 'vnet1', name: 'vnet1', speed: 10, status: 'up', utilization: 28, vlan: 200 }
        ]
      }
    },
    performance: {
      cpuUsage: [35, 40, 45, 42, 38, 44, 45, 41, 39, 42],
      memoryUsage: [72, 74, 75, 73, 74, 76, 75, 74, 73, 74],
      diskIO: [85, 92, 98, 88, 86, 95, 92, 89, 87, 90],
      networkIO: [320, 350, 380, 340, 330, 360, 350, 340, 335, 345],
      temperature: 0,
      powerConsumption: 0
    },
    hardware: {
      manufacturer: 'VMware',
      model: 'Virtual Machine',
      serialNumber: 'VM-2023-0845',
      biosVersion: 'VMware Virtual Platform',
      firmwareVersion: 'N/A',
      purchaseDate: '2023-01-15',
      warrantyExpiry: 'N/A',
      lastMaintenanceDate: 'N/A'
    },
    virtualization: {
      hypervisor: 'VMware',
      vms: 1,
      totalVCPUs: 16,
      totalVMemory: 64,
      overcommitRatio: 1.0
    },
    security: {
      lastPatchDate: '2024-02-10',
      vulnerabilities: 0,
      complianceScore: 98,
      firewallEnabled: true,
      antivirusStatus: 'active'
    },
    costs: {
      monthlyPower: 0,
      monthlyMaintenance: 50,
      monthlyLicense: 150,
      depreciationValue: 0
    }
  },
  {
    id: 'srv-004',
    hostname: 'storage-nas-01',
    ipAddress: '192.168.1.40',
    type: 'storage',
    status: 'online',
    location: 'Isfahan DC2',
    rackPosition: 'R05-U20',
    specifications: {
      cpu: {
        model: 'Intel Xeon E5-2630',
        cores: 8,
        threads: 16,
        speed: 2.3,
        usage: 25
      },
      memory: {
        total: 128,
        used: 96,
        type: 'DDR4 ECC',
        slots: 8,
        maxCapacity: 256
      },
      storage: {
        total: 200,
        used: 145,
        type: 'HDD',
        disks: [
          { id: 'hdd1', size: 20000, type: 'HDD', health: 'good', temperature: 35 },
          { id: 'hdd2', size: 20000, type: 'HDD', health: 'good', temperature: 34 },
          { id: 'hdd3', size: 20000, type: 'HDD', health: 'good', temperature: 36 },
          { id: 'hdd4', size: 20000, type: 'HDD', health: 'good', temperature: 35 },
          { id: 'hdd5', size: 20000, type: 'HDD', health: 'good', temperature: 37 },
          { id: 'hdd6', size: 20000, type: 'HDD', health: 'warning', temperature: 42 },
          { id: 'hdd7', size: 20000, type: 'HDD', health: 'good', temperature: 35 },
          { id: 'hdd8', size: 20000, type: 'HDD', health: 'good', temperature: 36 },
          { id: 'hdd9', size: 20000, type: 'HDD', health: 'good', temperature: 34 },
          { id: 'hdd10', size: 20000, type: 'HDD', health: 'good', temperature: 35 }
        ]
      },
      network: {
        interfaces: [
          { id: 'eth0', name: 'eth0', speed: 10, status: 'up', utilization: 65, vlan: 400 },
          { id: 'eth1', name: 'eth1', speed: 10, status: 'up', utilization: 62, vlan: 400 },
          { id: 'eth2', name: 'eth2', speed: 1, status: 'up', utilization: 15, vlan: 500 },
          { id: 'eth3', name: 'eth3', speed: 1, status: 'up', utilization: 12, vlan: 500 }
        ]
      }
    },
    performance: {
      cpuUsage: [20, 22, 25, 23, 21, 24, 25, 22, 21, 23],
      memoryUsage: [72, 73, 75, 74, 73, 75, 74, 73, 74, 74],
      diskIO: [850, 920, 980, 890, 870, 940, 900, 880, 860, 890],
      networkIO: [1200, 1350, 1450, 1300, 1250, 1400, 1350, 1300, 1250, 1325],
      temperature: 55,
      powerConsumption: 380
    },
    hardware: {
      manufacturer: 'NetApp',
      model: 'FAS8200',
      serialNumber: 'NA-FAS8200-2020-567',
      biosVersion: '11.2',
      firmwareVersion: 'ONTAP 9.8',
      purchaseDate: '2020-09-10',
      warrantyExpiry: '2025-09-10',
      lastMaintenanceDate: '2024-01-15'
    },
    security: {
      lastPatchDate: '2024-01-20',
      vulnerabilities: 1,
      complianceScore: 96,
      firewallEnabled: true,
      antivirusStatus: 'active'
    },
    costs: {
      monthlyPower: 220,
      monthlyMaintenance: 300,
      monthlyLicense: 600,
      depreciationValue: 25000
    }
  },
  {
    id: 'srv-005',
    hostname: 'blade-chassis-01',
    ipAddress: '192.168.1.50',
    type: 'blade',
    status: 'maintenance',
    location: 'Mashhad DC3',
    rackPosition: 'R08-U30',
    customer: 'Enterprise Corp',
    specifications: {
      cpu: {
        model: 'Intel Xeon Platinum 8280',
        cores: 28,
        threads: 56,
        speed: 2.7,
        usage: 0
      },
      memory: {
        total: 384,
        used: 0,
        type: 'DDR4 ECC',
        slots: 24,
        maxCapacity: 768
      },
      storage: {
        total: 5,
        used: 0,
        type: 'SSD',
        disks: [
          { id: 'blade-ssd1', size: 1000, type: 'SSD', health: 'good', temperature: 0 },
          { id: 'blade-ssd2', size: 1000, type: 'SSD', health: 'good', temperature: 0 },
          { id: 'blade-ssd3', size: 1000, type: 'SSD', health: 'good', temperature: 0 },
          { id: 'blade-ssd4', size: 1000, type: 'SSD', health: 'good', temperature: 0 },
          { id: 'blade-ssd5', size: 1000, type: 'SSD', health: 'good', temperature: 0 }
        ]
      },
      network: {
        interfaces: [
          { id: 'blade-eth0', name: 'eth0', speed: 25, status: 'down', utilization: 0 },
          { id: 'blade-eth1', name: 'eth1', speed: 25, status: 'down', utilization: 0 },
          { id: 'blade-fc0', name: 'fc0', speed: 16, status: 'down', utilization: 0 },
          { id: 'blade-fc1', name: 'fc1', speed: 16, status: 'down', utilization: 0 }
        ]
      }
    },
    performance: {
      cpuUsage: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      memoryUsage: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      diskIO: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      networkIO: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      temperature: 25,
      powerConsumption: 100
    },
    hardware: {
      manufacturer: 'Cisco',
      model: 'UCS B200 M5',
      serialNumber: 'CS-B200M5-2022-789',
      biosVersion: '4.1.2c',
      firmwareVersion: '4.2(1f)',
      purchaseDate: '2022-04-20',
      warrantyExpiry: '2025-04-20',
      lastMaintenanceDate: '2024-02-15'
    },
    security: {
      lastPatchDate: '2024-02-15',
      vulnerabilities: 0,
      complianceScore: 100,
      firewallEnabled: true,
      antivirusStatus: 'inactive'
    },
    costs: {
      monthlyPower: 60,
      monthlyMaintenance: 200,
      monthlyLicense: 300,
      depreciationValue: 12000
    }
  }
]

// Generate real-time performance data
export const generatePerformanceData = (server: Server) => {
  return {
    cpuUsage: server.performance.cpuUsage[server.performance.cpuUsage.length - 1] + (Math.random() - 0.5) * 10,
    memoryUsage: server.performance.memoryUsage[server.performance.memoryUsage.length - 1] + (Math.random() - 0.5) * 5,
    diskIO: server.performance.diskIO[server.performance.diskIO.length - 1] + (Math.random() - 0.5) * 50,
    networkIO: server.performance.networkIO[server.performance.networkIO.length - 1] + (Math.random() - 0.5) * 100,
    temperature: server.performance.temperature + (Math.random() - 0.5) * 2,
    timestamp: new Date().toISOString()
  }
}

// Generate historical performance data
export const generateHistoricalPerformanceData = (metric: 'cpu' | 'memory' | 'disk' | 'network', hours = 24) => {
  const data = []
  const now = new Date()
  
  for (let i = hours; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000)
    let value = 0
    
    switch (metric) {
      case 'cpu':
        value = 50 + Math.sin(i / 4) * 20 + (Math.random() - 0.5) * 10
        break
      case 'memory':
        value = 70 + Math.sin(i / 6) * 10 + (Math.random() - 0.5) * 5
        break
      case 'disk':
        value = 100 + Math.sin(i / 3) * 50 + (Math.random() - 0.5) * 20
        break
      case 'network':
        value = 500 + Math.sin(i / 2) * 200 + (Math.random() - 0.5) * 100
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

// Additional helper functions
export const generateCapacityProjections = (servers: Server[]): DetailedCapacityProjection[] => {
  const projections: DetailedCapacityProjection[] = []
  const resources = ['cpu', 'memory', 'storage', 'network', 'power'] as const
  
  servers.forEach(server => {
    resources.forEach(resource => {
      const currentUsage = Math.floor(Math.random() * 60) + 20
      const growthRate = Math.random() * 0.05 + 0.02 // 2-7% growth per month
      
      projections.push({
        serverId: server.id,
        resource,
        currentUsage,
        projectedUsage: {
          oneMonth: Math.min(currentUsage * (1 + growthRate), 100),
          threeMonths: Math.min(currentUsage * Math.pow(1 + growthRate, 3), 100),
          sixMonths: Math.min(currentUsage * Math.pow(1 + growthRate, 6), 100),
          oneYear: Math.min(currentUsage * Math.pow(1 + growthRate, 12), 100)
        },
        growthRate: growthRate * 100,
        saturationDate: currentUsage * Math.pow(1 + growthRate, 12) > 85 
          ? new Date(Date.now() + Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString()
          : null,
        recommendations: [
          growthRate > 0.05 ? 'Consider scaling resources' : 'Monitor usage trends',
          currentUsage > 70 ? 'Plan for capacity expansion' : 'Current capacity is adequate'
        ]
      })
    })
  })
  
  return projections
}

export const generateFailurePredictions = (servers: Server[]): FailurePrediction[] => {
  const predictions: FailurePrediction[] = []
  const components = ['CPU', 'Memory', 'Storage', 'Power Supply', 'Network Card']
  
  servers.forEach(server => {
    // Generate 1-3 predictions per server
    const numPredictions = Math.floor(Math.random() * 3) + 1
    
    for (let i = 0; i < numPredictions; i++) {
      const component = components[Math.floor(Math.random() * components.length)]
      const probability = Math.random() * 100
      
      predictions.push({
        serverId: server.id,
        component,
        componentId: `${server.id}-${component.toLowerCase().replace(/\s+/g, '-')}-${i}`,
        probability,
        failureProbability: probability,
        timeToFailure: Math.floor(Math.random() * 365) + 1,
        estimatedTimeToFailure: Math.floor(Math.random() * 365) + 1,
        severity: probability > 75 ? 'critical' : probability > 50 ? 'high' : probability > 25 ? 'medium' : 'low',
        recommendedAction: probability > 50 ? 'Schedule preventive maintenance' : 'Monitor component health',
        symptoms: ['High temperature', 'Performance degradation', 'Increased error rate'],
        dataPoints: Array.from({ length: 10 }, (_, i) => ({
          time: new Date(Date.now() - (10 - i) * 24 * 60 * 60 * 1000).toISOString(),
          value: Math.random() * 100
        }))
      })
    }
  })
  
  return predictions
}

export const generateMaintenanceTasks = (servers: Server[]): MaintenanceTask[] => {
  const tasks: MaintenanceTask[] = []
  const taskTypes = ['Firmware Update', 'Hardware Inspection', 'Disk Replacement', 'Memory Upgrade', 'Cooling Maintenance']
  const teams = ['Hardware Team', 'Network Team', 'Storage Team', 'Security Team']
  
  servers.forEach(server => {
    // Generate 0-2 tasks per server
    const numTasks = Math.floor(Math.random() * 3)
    
    for (let i = 0; i < numTasks; i++) {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)]
      const scheduledDate = new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000)
      
      tasks.push({
        id: `task-${server.id}-${i}`,
        serverId: server.id,
        title: `${taskType} for ${server.hostname}`,
        type: taskType,
        priority: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
        status: scheduledDate < new Date() ? 'overdue' : 'scheduled',
        scheduledDate: scheduledDate.toISOString(),
        estimatedDuration: Math.floor(Math.random() * 240) + 30, // 30-270 minutes
        requiredDowntime: Math.floor(Math.random() * 120) + 10, // 10-130 minutes
        assignedTo: 'Tech ' + Math.floor(Math.random() * 10 + 1),
        assignedTeam: teams[Math.floor(Math.random() * teams.length)],
        description: `Perform ${taskType.toLowerCase()} on ${server.hostname}`,
        dependencies: i > 0 ? [`task-${server.id}-${i-1}`] : []
      })
    }
  })
  
  return tasks
}

export const generatePerformanceHistory = (serverId: string, metric: 'cpu' | 'memory' | 'storage' | 'network', days = 7): PerformanceHistory[] => {
  const history: PerformanceHistory[] = []
  const now = new Date()
  
  for (let d = 0; d < days; d++) {
    for (let h = 0; h < 24; h++) {
      const timestamp = new Date(now.getTime() - (d * 24 + h) * 60 * 60 * 1000)
      const baseValue = metric === 'cpu' ? 50 : metric === 'memory' ? 70 : metric === 'storage' ? 60 : 40
      const variance = Math.sin((d * 24 + h) / 6) * 20 + (Math.random() - 0.5) * 10
      
      let value: number | { usage: number } | { used: number; total: number } | { bytesIn: number; bytesOut: number } | { perCore: number[] }
      
      switch (metric) {
        case 'cpu':
          value = {
            usage: Math.max(0, Math.min(100, baseValue + variance)),
            perCore: Array.from({ length: 8 }, () => Math.max(0, Math.min(100, baseValue + variance + (Math.random() - 0.5) * 10)))
          }
          break
        case 'memory':
          value = {
            used: Math.max(0, Math.min(100, baseValue + variance)),
            total: 100
          }
          break
        case 'network':
          value = {
            bytesIn: Math.max(0, 1000000 * (1 + variance / 50)),
            bytesOut: Math.max(0, 800000 * (1 + variance / 50))
          }
          break
        default:
          value = Math.max(0, Math.min(100, baseValue + variance))
      }
      
      history.push({
        timestamp: timestamp.toISOString(),
        serverId,
        metric,
        value,
        min: baseValue - 20,
        max: baseValue + 20,
        avg: baseValue
      })
    }
  }
  
  return history.reverse()
}

export const generateRemoteManagementInfo = (): RemoteManagementInfo => {
  return {
    serverId: '',
    ipmiEnabled: true,
    ipmiVersion: '2.0',
    ipmiAddress: '192.168.100.10',
    powerStatus: 'on',
    powerControl: {
      status: 'on',
      uptime: Math.floor(Math.random() * 365 * 24),
      lastStarted: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      scheduledPowerOn: undefined
    },
    supportedFeatures: ['Power Control', 'KVM', 'Virtual Media', 'Remote Console', 'Sensor Data'],
    temperature: 65 + Math.random() * 10,
    fanSpeed: Array.from({ length: 6 }, () => 3000 + Math.random() * 1000),
    voltage: [12.1, 5.05, 3.32, 1.05],
    lastAccess: new Date().toISOString(),
    alerts: Math.random() > 0.7 ? ['High temperature warning'] : [],
    sensors: {
      cpuTemp: 65 + Math.random() * 10,
      systemTemp: 45 + Math.random() * 10,
      psuTemp: [55 + Math.random() * 10, 58 + Math.random() * 10]
    },
    kvmEnabled: true,
    webGuiUrl: 'https://192.168.100.10:443',
    serialConsole: {
      enabled: true,
      port: 623,
      baudRate: 115200
    },
    systemInfo: {
      biosVersion: '2.1.0',
      firmwareVersion: '3.45.0',
      lastUpdate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  }
}

export const generateConfigChanges = (servers: Server[]): ConfigChange[] => {
  const changes: ConfigChange[] = []
  const changeTypes = ['BIOS Update', 'Firmware Update', 'Network Configuration', 'Storage Configuration', 'Security Patch']
  
  servers.forEach(server => {
    // Generate 0-3 config changes per server
    const numChanges = Math.floor(Math.random() * 4)
    
    for (let i = 0; i < numChanges; i++) {
      const changeType = changeTypes[Math.floor(Math.random() * changeTypes.length)]
      const timestamp = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      
      changes.push({
        id: `change-${server.id}-${i}`,
        serverId: server.id,
        timestamp: timestamp.toISOString(),
        type: changeType,
        component: changeType.split(' ')[0].toLowerCase(),
        oldValue: 'v1.0.0',
        newValue: 'v1.1.0',
        status: timestamp < new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) ? 'applied' : 'pending',
        user: 'admin',
        risk: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low',
        impact: Math.random() > 0.5 ? 'restart_required' : 'no_impact'
      })
    }
  })
  
  return changes.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}
// Additional type exports
export interface CapacityProjection {
  month: string
  cpu: number
  memory: number
  storage: number
  network: number
}

export interface DetailedCapacityProjection {
  serverId: string
  resource: 'cpu' | 'memory' | 'storage' | 'network' | 'power'
  currentUsage: number
  projectedUsage: {
    oneMonth: number
    threeMonths: number
    sixMonths: number
    oneYear: number
  }
  growthRate: number
  saturationDate: string | null
  recommendations: string[]
}

export interface FailurePrediction {
  serverId: string
  component: string
  componentId?: string
  probability: number
  failureProbability?: number
  timeToFailure: number
  estimatedTimeToFailure?: number
  severity: 'low' | 'medium' | 'high' | 'critical'
  recommendedAction: string
  symptoms?: string[]
  dataPoints?: { time: string; value: number }[]
}

export interface MaintenanceTask {
  id: string
  serverId: string
  title?: string
  type: string
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue'
  scheduledDate: string
  estimatedDuration: number
  requiredDowntime?: number
  assignedTo: string
  assignedTeam?: string
  description: string
  dependencies?: string[]
}

export interface PerformanceMetrics {
  timestamp: string
  cpu: number | { usage: number; perCore?: number[] }
  memory: number | { used: number; total: number }
  disk: number
  network: number | { bytesIn: number; bytesOut: number }
  io?: { read: number; write: number }
  latency: number
  errorRate: number
}

export interface PerformanceHistory {
  timestamp: string
  serverId: string
  metric: string
  value: number | { usage: number } | { used: number; total: number } | { bytesIn: number; bytesOut: number } | { perCore: number[] }
  min: number
  max: number
  avg: number
}

export interface RemoteManagementInfo {
  serverId: string
  ipmiEnabled: boolean
  ipmiVersion: string
  ipmiAddress?: string
  powerStatus: 'on' | 'off' | 'standby'
  powerControl?: {
    status: 'on' | 'off' | 'standby'
    uptime?: number
    lastStarted?: string
    scheduledPowerOn?: string
  }
  supportedFeatures?: string[]
  temperature: number
  fanSpeed: number[]
  voltage: number[]
  lastAccess: string
  alerts: string[]
  sensors?: {
    cpuTemp: number
    systemTemp: number
    psuTemp: number[]
  }
  kvmEnabled?: boolean
  webGuiUrl?: string
  serialConsole?: {
    enabled: boolean
    port: number
    baudRate: number
  }
  systemInfo?: {
    biosVersion: string
    firmwareVersion: string
    lastUpdate: string
  }
}

export interface ConfigChange {
  id: string
  serverId: string
  timestamp: string
  type: string
  component?: string
  oldValue: string
  newValue: string
  status: 'pending' | 'applied' | 'failed' | 'rolled_back'
  user: string
  risk: 'low' | 'medium' | 'high'
  impact?: string
}
