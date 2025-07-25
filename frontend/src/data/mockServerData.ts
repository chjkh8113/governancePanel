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
<<<<<<< HEAD
export const generateHistoricalPerformance = (metric: string, hours: number = 24) => {
=======
export const generateHistoricalPerformance = (metric: string, hours = 24) => {
>>>>>>> origin/main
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
<<<<<<< HEAD
}

// Configuration change history
export interface ConfigChange {
  id: string
  serverId: string
  timestamp: string
  user: string
  category: 'bios' | 'firmware' | 'hardware' | 'network' | 'storage'
  component: string
  oldValue: string
  newValue: string
  status: 'pending' | 'applied' | 'failed' | 'rolled_back'
  impact: 'low' | 'medium' | 'high'
}

// Maintenance schedule
export interface MaintenanceTask {
  id: string
  serverId: string
  type: 'firmware_update' | 'hardware_replacement' | 'preventive' | 'inspection' | 'cleaning'
  title: string
  description: string
  scheduledDate: string
  estimatedDuration: number // hours
  priority: 'low' | 'medium' | 'high' | 'critical'
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled' | 'overdue'
  requiredDowntime: boolean
  assignedTeam: string
  dependencies: string[]
}

// Remote management capabilities
export interface RemoteManagementInfo {
  serverId: string
  ipmiEnabled: boolean
  ipmiVersion: string
  ipmiAddress: string
  supportedFeatures: string[]
  powerControl: {
    status: 'on' | 'off' | 'suspended'
    lastStateChange: string
    scheduledActions: Array<{
      action: 'power_on' | 'power_off' | 'reboot'
      scheduledTime: string
      reason: string
    }>
  }
  kvmAccess: {
    available: boolean
    activeSession: boolean
    lastAccess: string
  }
  sensorData: {
    temperature: Array<{ name: string; value: number; threshold: number }>
    fanSpeed: Array<{ name: string; rpm: number; status: string }>
    voltage: Array<{ name: string; value: number; min: number; max: number }>
  }
}

// Performance analytics data
export interface PerformanceMetrics {
  serverId: string
  timestamp: string
  cpu: {
    usage: number
    perCore: number[]
    processes: number
    loadAverage: [number, number, number]
    contextSwitches: number
  }
  memory: {
    used: number
    free: number
    cached: number
    buffers: number
    swapUsed: number
    pageErrors: number
  }
  io: {
    readOps: number
    writeOps: number
    readBandwidth: number // MB/s
    writeBandwidth: number // MB/s
    avgLatency: number // ms
    queueDepth: number
  }
  network: {
    packetsIn: number
    packetsOut: number
    bytesIn: number
    bytesOut: number
    errors: number
    drops: number
  }
}

// Hardware failure predictions
export interface FailurePrediction {
  serverId: string
  component: string
  componentId: string
  failureProbability: number
  estimatedTimeToFailure: number // days
  symptoms: string[]
  recommendedAction: string
  severity: 'low' | 'medium' | 'high' | 'critical'
  dataPoints: Array<{
    metric: string
    value: number
    threshold: number
    trend: 'stable' | 'increasing' | 'decreasing'
  }>
}

// Capacity planning data
export interface CapacityProjection {
  serverId: string
  resource: 'cpu' | 'memory' | 'storage' | 'network' | 'power'
  currentUsage: number
  projectedUsage: {
    oneMonth: number
    threeMonths: number
    sixMonths: number
    oneYear: number
  }
  saturationDate: string
  growthRate: number // percentage per month
  recommendations: string[]
}

// Generate configuration changes
export const generateConfigChanges = (servers: Server[]): ConfigChange[] => {
  const changes: ConfigChange[] = []
  const categories: ConfigChange['category'][] = ['bios', 'firmware', 'hardware', 'network', 'storage']
  const statuses: ConfigChange['status'][] = ['pending', 'applied', 'failed', 'rolled_back']
  const impacts: ConfigChange['impact'][] = ['low', 'medium', 'high']
  
  servers.forEach(server => {
    // Generate 3-5 recent changes per server
    const numChanges = Math.floor(Math.random() * 3) + 3
    for (let i = 0; i < numChanges; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)]
      changes.push({
        id: `change-${server.id}-${i}`,
        serverId: server.id,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        user: ['admin', 'sysop', 'engineer'][Math.floor(Math.random() * 3)],
        category,
        component: getComponentByCategory(category),
        oldValue: getOldValue(category),
        newValue: getNewValue(category),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        impact: impacts[Math.floor(Math.random() * impacts.length)]
      })
    }
  })
  
  return changes.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

function getComponentByCategory(category: ConfigChange['category']): string {
  const components = {
    bios: ['Boot Order', 'Power Management', 'Virtualization Settings', 'Security Settings'],
    firmware: ['BMC Firmware', 'RAID Controller', 'NIC Firmware', 'SSD Firmware'],
    hardware: ['CPU Configuration', 'Memory Configuration', 'PCIe Slot Assignment'],
    network: ['VLAN Configuration', 'NIC Teaming', 'MTU Size', 'IP Configuration'],
    storage: ['RAID Configuration', 'Storage Pool', 'LUN Mapping', 'Cache Settings']
  }
  const categoryComponents = components[category]
  return categoryComponents[Math.floor(Math.random() * categoryComponents.length)]
}

function getOldValue(category: ConfigChange['category']): string {
  const values = {
    bios: ['Legacy', 'UEFI', 'Disabled', 'Enabled'],
    firmware: ['v1.2.3', 'v2.0.1', 'v3.1.0', 'v4.0.0'],
    hardware: ['8 Cores', '16GB RAM', 'Slot 1', 'Auto'],
    network: ['VLAN 100', '1500 MTU', 'Active-Backup', '192.168.1.10'],
    storage: ['RAID 5', '1TB', 'Write-Through', 'Enabled']
  }
  const categoryValues = values[category]
  return categoryValues[Math.floor(Math.random() * categoryValues.length)]
}

function getNewValue(category: ConfigChange['category']): string {
  const values = {
    bios: ['UEFI', 'Legacy', 'Enabled', 'Disabled'],
    firmware: ['v1.2.4', 'v2.0.2', 'v3.1.1', 'v4.0.1'],
    hardware: ['16 Cores', '32GB RAM', 'Slot 2', 'Manual'],
    network: ['VLAN 200', '9000 MTU', 'LACP', '192.168.2.10'],
    storage: ['RAID 6', '2TB', 'Write-Back', 'Disabled']
  }
  const categoryValues = values[category]
  return categoryValues[Math.floor(Math.random() * categoryValues.length)]
}

// Generate maintenance tasks
export const generateMaintenanceTasks = (servers: Server[]): MaintenanceTask[] => {
  const tasks: MaintenanceTask[] = []
  const types: MaintenanceTask['type'][] = ['firmware_update', 'hardware_replacement', 'preventive', 'inspection', 'cleaning']
  const priorities: MaintenanceTask['priority'][] = ['low', 'medium', 'high', 'critical']
  const statuses: MaintenanceTask['status'][] = ['scheduled', 'in_progress', 'completed', 'cancelled', 'overdue']
  const teams = ['Infrastructure Team', 'Hardware Team', 'Network Team', 'Storage Team']
  
  servers.forEach(server => {
    // Generate 2-4 maintenance tasks per server
    const numTasks = Math.floor(Math.random() * 3) + 2
    for (let i = 0; i < numTasks; i++) {
      const type = types[Math.floor(Math.random() * types.length)]
      const scheduledDate = new Date(Date.now() + (Math.random() - 0.3) * 60 * 24 * 60 * 60 * 1000)
      const status = scheduledDate < new Date() && Math.random() > 0.7 ? 'overdue' : statuses[Math.floor(Math.random() * statuses.length)]
      
      tasks.push({
        id: `task-${server.id}-${i}`,
        serverId: server.id,
        type,
        title: getMaintenanceTitle(type),
        description: getMaintenanceDescription(type, server),
        scheduledDate: scheduledDate.toISOString(),
        estimatedDuration: Math.floor(Math.random() * 4) + 1,
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        status,
        requiredDowntime: type !== 'inspection' && Math.random() > 0.3,
        assignedTeam: teams[Math.floor(Math.random() * teams.length)],
        dependencies: i > 0 && Math.random() > 0.7 ? [`task-${server.id}-${i-1}`] : []
      })
    }
  })
  
  return tasks.sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
}

function getMaintenanceTitle(type: MaintenanceTask['type']): string {
  const titles = {
    firmware_update: ['BIOS Update', 'BMC Firmware Update', 'RAID Controller Update', 'NIC Firmware Update'],
    hardware_replacement: ['Replace Failed Disk', 'Upgrade Memory', 'Replace Power Supply', 'Replace Fan Module'],
    preventive: ['Quarterly Inspection', 'Annual Service', 'Performance Tuning', 'Cable Management'],
    inspection: ['Health Check', 'Temperature Analysis', 'Component Verification', 'Log Review'],
    cleaning: ['Dust Removal', 'Filter Replacement', 'Thermal Paste Renewal', 'Cable Organizing']
  }
  const typeTitles = titles[type]
  return typeTitles[Math.floor(Math.random() * typeTitles.length)]
}

function getMaintenanceDescription(type: MaintenanceTask['type'], server: Server): string {
  const descriptions = {
    firmware_update: `Update firmware to address security vulnerabilities and improve stability for ${server.hostname}`,
    hardware_replacement: `Replace aging hardware component to prevent potential failure on ${server.hostname}`,
    preventive: `Scheduled preventive maintenance to ensure optimal performance of ${server.hostname}`,
    inspection: `Routine inspection to verify all components are functioning correctly on ${server.hostname}`,
    cleaning: `Physical cleaning to prevent overheating and maintain airflow for ${server.hostname}`
  }
  return descriptions[type]
}

// Generate remote management info
export const generateRemoteManagementInfo = (servers: Server[]): RemoteManagementInfo[] => {
  return servers.map(server => ({
    serverId: server.id,
    ipmiEnabled: server.type !== 'virtual',
    ipmiVersion: server.type === 'virtual' ? 'N/A' : `IPMI ${Math.random() > 0.5 ? '2.0' : '1.5'}`,
    ipmiAddress: server.type === 'virtual' ? 'N/A' : `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    supportedFeatures: server.type === 'virtual' 
      ? ['Virtual Console', 'Power Control'] 
      : ['Power Control', 'KVM-over-IP', 'Virtual Media', 'Serial-over-LAN', 'Sensor Monitoring', 'Event Logging'],
    powerControl: {
      status: server.status === 'offline' ? 'off' : 'on',
      lastStateChange: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      scheduledActions: Math.random() > 0.7 ? [{
        action: 'reboot' as const,
        scheduledTime: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        reason: 'Monthly maintenance reboot'
      }] : []
    },
    kvmAccess: {
      available: server.type !== 'virtual',
      activeSession: server.type !== 'virtual' && Math.random() > 0.8,
      lastAccess: new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString()
    },
    sensorData: {
      temperature: [
        { name: 'CPU1', value: 45 + Math.random() * 20, threshold: 75 },
        { name: 'CPU2', value: 43 + Math.random() * 20, threshold: 75 },
        { name: 'Inlet', value: 25 + Math.random() * 10, threshold: 40 },
        { name: 'Exhaust', value: 35 + Math.random() * 15, threshold: 55 }
      ],
      fanSpeed: [
        { name: 'Fan1', rpm: 3000 + Math.floor(Math.random() * 2000), status: 'Normal' },
        { name: 'Fan2', rpm: 3000 + Math.floor(Math.random() * 2000), status: 'Normal' },
        { name: 'Fan3', rpm: 3000 + Math.floor(Math.random() * 2000), status: Math.random() > 0.9 ? 'Warning' : 'Normal' },
        { name: 'Fan4', rpm: 3000 + Math.floor(Math.random() * 2000), status: 'Normal' }
      ],
      voltage: [
        { name: '12V Rail', value: 11.8 + Math.random() * 0.4, min: 11.4, max: 12.6 },
        { name: '5V Rail', value: 4.9 + Math.random() * 0.2, min: 4.75, max: 5.25 },
        { name: '3.3V Rail', value: 3.25 + Math.random() * 0.1, min: 3.135, max: 3.465 }
      ]
    }
  }))
}

// Generate performance metrics history
export const generatePerformanceHistory = (server: Server, hours: number = 24): PerformanceMetrics[] => {
  const metrics: PerformanceMetrics[] = []
  const now = new Date()
  
  for (let i = 0; i < hours * 60; i += 5) { // 5-minute intervals
    const timestamp = new Date(now.getTime() - i * 60 * 1000)
    const baseLoad = 30 + Math.sin(i / 120) * 20 // Sinusoidal pattern for daily load
    
    metrics.push({
      serverId: server.id,
      timestamp: timestamp.toISOString(),
      cpu: {
        usage: Math.max(0, Math.min(100, baseLoad + (Math.random() - 0.5) * 20)),
        perCore: Array(server.specifications.cpu.cores).fill(0).map(() => 
          Math.max(0, Math.min(100, baseLoad + (Math.random() - 0.5) * 30))
        ),
        processes: Math.floor(100 + Math.random() * 200),
        loadAverage: [
          (baseLoad / 100) * server.specifications.cpu.cores,
          (baseLoad / 100) * server.specifications.cpu.cores * 0.8,
          (baseLoad / 100) * server.specifications.cpu.cores * 0.6
        ] as [number, number, number],
        contextSwitches: Math.floor(5000 + Math.random() * 10000)
      },
      memory: {
        used: server.specifications.memory.used * 1024 * 1024 * 1024,
        free: (server.specifications.memory.total - server.specifications.memory.used) * 1024 * 1024 * 1024,
        cached: server.specifications.memory.used * 0.3 * 1024 * 1024 * 1024,
        buffers: server.specifications.memory.used * 0.1 * 1024 * 1024 * 1024,
        swapUsed: Math.random() * 2 * 1024 * 1024 * 1024,
        pageErrors: Math.floor(Math.random() * 100)
      },
      io: {
        readOps: Math.floor(100 + Math.random() * 500),
        writeOps: Math.floor(50 + Math.random() * 300),
        readBandwidth: 50 + Math.random() * 200,
        writeBandwidth: 30 + Math.random() * 150,
        avgLatency: 1 + Math.random() * 5,
        queueDepth: Math.floor(Math.random() * 32)
      },
      network: {
        packetsIn: Math.floor(1000 + Math.random() * 5000),
        packetsOut: Math.floor(800 + Math.random() * 4000),
        bytesIn: Math.floor(1024 * 1024 * (10 + Math.random() * 90)),
        bytesOut: Math.floor(1024 * 1024 * (8 + Math.random() * 72)),
        errors: Math.floor(Math.random() * 10),
        drops: Math.floor(Math.random() * 5)
      }
    })
  }
  
  return metrics.reverse()
}

// Generate failure predictions
export const generateFailurePredictions = (servers: Server[]): FailurePrediction[] => {
  const predictions: FailurePrediction[] = []
  const severities: FailurePrediction['severity'][] = ['low', 'medium', 'high', 'critical']
  
  servers.forEach(server => {
    // Check for disk failures
    server.specifications.storage.disks.forEach(disk => {
      if (disk.health !== 'good' || Math.random() > 0.8) {
        const severity = disk.health === 'critical' ? 'critical' : 
                        disk.health === 'warning' ? 'high' : 
                        'medium'
        predictions.push({
          serverId: server.id,
          component: 'Storage',
          componentId: disk.id,
          failureProbability: disk.health === 'critical' ? 90 : disk.health === 'warning' ? 60 : 30,
          estimatedTimeToFailure: disk.health === 'critical' ? 7 : disk.health === 'warning' ? 30 : 90,
          symptoms: [
            'Increased read errors',
            'High temperature',
            'SMART errors detected',
            'Performance degradation'
          ].slice(0, Math.floor(Math.random() * 3) + 2),
          recommendedAction: disk.health === 'critical' ? 'Replace immediately' : 'Schedule replacement',
          severity,
          dataPoints: [
            { metric: 'Temperature', value: disk.temperature, threshold: 50, trend: 'increasing' },
            { metric: 'Read Errors', value: Math.floor(Math.random() * 100), threshold: 50, trend: 'increasing' },
            { metric: 'Write Errors', value: Math.floor(Math.random() * 50), threshold: 25, trend: 'stable' }
          ]
        })
      }
    })
    
    // Random predictions for other components
    if (Math.random() > 0.7) {
      const components = ['Power Supply', 'Memory Module', 'CPU Fan', 'Network Card']
      const component = components[Math.floor(Math.random() * components.length)]
      predictions.push({
        serverId: server.id,
        component,
        componentId: `${component.toLowerCase().replace(' ', '-')}-1`,
        failureProbability: 20 + Math.random() * 40,
        estimatedTimeToFailure: 30 + Math.floor(Math.random() * 90),
        symptoms: getComponentSymptoms(component),
        recommendedAction: 'Monitor closely and prepare replacement',
        severity: severities[Math.floor(Math.random() * severities.length)],
        dataPoints: getComponentDataPoints(component)
      })
    }
  })
  
  return predictions.sort((a, b) => b.failureProbability - a.failureProbability)
}

function getComponentSymptoms(component: string): string[] {
  const symptoms = {
    'Power Supply': ['Voltage fluctuations', 'Increased noise', 'Temperature spikes', 'Efficiency drop'],
    'Memory Module': ['ECC errors increasing', 'Random crashes', 'Performance degradation'],
    'CPU Fan': ['RPM variations', 'Increased noise', 'Temperature rise', 'Bearing wear'],
    'Network Card': ['Packet drops', 'Link flapping', 'CRC errors', 'Speed degradation']
  }
  const componentSymptoms = symptoms[component as keyof typeof symptoms] || []
  return componentSymptoms.slice(0, Math.floor(Math.random() * 3) + 2)
}

function getComponentDataPoints(component: string): FailurePrediction['dataPoints'] {
  const dataPoints = {
    'Power Supply': [
      { metric: 'Output Voltage', value: 11.7, threshold: 11.4, trend: 'decreasing' as const },
      { metric: 'Efficiency', value: 82, threshold: 80, trend: 'decreasing' as const },
      { metric: 'Temperature', value: 55, threshold: 60, trend: 'increasing' as const }
    ],
    'Memory Module': [
      { metric: 'ECC Errors', value: 25, threshold: 50, trend: 'increasing' as const },
      { metric: 'Temperature', value: 72, threshold: 80, trend: 'stable' as const }
    ],
    'CPU Fan': [
      { metric: 'RPM', value: 2800, threshold: 2500, trend: 'decreasing' as const },
      { metric: 'Vibration', value: 0.8, threshold: 1.0, trend: 'increasing' as const }
    ],
    'Network Card': [
      { metric: 'Error Rate', value: 0.02, threshold: 0.05, trend: 'increasing' as const },
      { metric: 'Temperature', value: 65, threshold: 70, trend: 'stable' as const }
    ]
  }
  return dataPoints[component as keyof typeof dataPoints] || []
}

// Generate capacity projections
export const generateCapacityProjections = (servers: Server[]): CapacityProjection[] => {
  const projections: CapacityProjection[] = []
  const resources: CapacityProjection['resource'][] = ['cpu', 'memory', 'storage', 'network', 'power']
  
  servers.forEach(server => {
    resources.forEach(resource => {
      const currentUsage = getCurrentResourceUsage(server, resource)
      const growthRate = 2 + Math.random() * 8 // 2-10% monthly growth
      
      projections.push({
        serverId: server.id,
        resource,
        currentUsage,
        projectedUsage: {
          oneMonth: Math.min(100, currentUsage * Math.pow(1 + growthRate / 100, 1)),
          threeMonths: Math.min(100, currentUsage * Math.pow(1 + growthRate / 100, 3)),
          sixMonths: Math.min(100, currentUsage * Math.pow(1 + growthRate / 100, 6)),
          oneYear: Math.min(100, currentUsage * Math.pow(1 + growthRate / 100, 12))
        },
        saturationDate: calculateSaturationDate(currentUsage, growthRate),
        growthRate,
        recommendations: getCapacityRecommendations(resource, currentUsage, growthRate)
      })
    })
  })
  
  return projections
}

function getCurrentResourceUsage(server: Server, resource: CapacityProjection['resource']): number {
  switch (resource) {
    case 'cpu':
      return server.specifications.cpu.usage
    case 'memory':
      return (server.specifications.memory.used / server.specifications.memory.total) * 100
    case 'storage':
      return (server.specifications.storage.used / server.specifications.storage.total) * 100
    case 'network':
      return Math.max(...server.specifications.network.interfaces.map(i => i.utilization))
    case 'power':
      return (server.performance.powerConsumption / 800) * 100 // Assume 800W max
    default:
      return 0
  }
}

function calculateSaturationDate(currentUsage: number, growthRate: number): string {
  if (currentUsage >= 90) return new Date().toISOString()
  
  // If growth rate is 0 or negative, or currentUsage is 0, return a far future date
  if (growthRate <= 0 || currentUsage <= 0) {
    const farFuture = new Date()
    farFuture.setFullYear(farFuture.getFullYear() + 10)
    return farFuture.toISOString()
  }
  
  const monthsToSaturation = Math.log(90 / currentUsage) / Math.log(1 + growthRate / 100)
  
  // Check for invalid calculation result
  if (!isFinite(monthsToSaturation) || monthsToSaturation < 0) {
    const farFuture = new Date()
    farFuture.setFullYear(farFuture.getFullYear() + 10)
    return farFuture.toISOString()
  }
  
  const saturationDate = new Date()
  saturationDate.setMonth(saturationDate.getMonth() + Math.floor(monthsToSaturation))
  
  return saturationDate.toISOString()
}

function getCapacityRecommendations(resource: string, usage: number, growth: number): string[] {
  const recommendations: string[] = []
  
  if (usage > 80) {
    recommendations.push(`Immediate ${resource} upgrade required`)
  } else if (usage > 70) {
    recommendations.push(`Plan ${resource} expansion within 3 months`)
  }
  
  if (growth > 5) {
    recommendations.push(`High growth rate detected - implement resource optimization`)
  }
  
  switch (resource) {
    case 'cpu':
      recommendations.push('Consider workload distribution', 'Enable CPU throttling for non-critical tasks')
      break
    case 'memory':
      recommendations.push('Review memory-intensive applications', 'Implement memory compression')
      break
    case 'storage':
      recommendations.push('Archive old data', 'Implement data deduplication')
      break
    case 'network':
      recommendations.push('Upgrade network interface', 'Implement traffic shaping')
      break
    case 'power':
      recommendations.push('Review power efficiency settings', 'Consider power capping')
      break
  }
  
  return recommendations.slice(0, 3)
=======
>>>>>>> origin/main
}