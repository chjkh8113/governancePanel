import { useState, useEffect } from 'react'
import { useLanguage } from '../../hooks/useLanguage'
import { useTheme } from '../../hooks/useTheme'
import { DataCenter } from '../../data/mockInfrastructureData'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement)

interface NetworkInfrastructureProps {
  dataCenters: DataCenter[]
}

interface NetworkNode {
  id: string
  name: string
  type: 'core' | 'distribution' | 'access' | 'edge'
  status: 'active' | 'warning' | 'critical' | 'offline'
  utilization: number
  connections: number
  throughput: number // Gbps
}

interface ISPConnection {
  id: string
  provider: string
  bandwidth: number // Gbps
  utilization: number // percentage
  latency: number // ms
  packetLoss: number // percentage
  status: 'active' | 'degraded' | 'down'
}

const NetworkInfrastructure = ({ dataCenters }: NetworkInfrastructureProps) => {
  const { t, language } = useLanguage()
  const { theme } = useTheme()
  const [selectedDC, setSelectedDC] = useState<string>('all')
  const [networkView, setNetworkView] = useState<'topology' | 'traffic' | 'isp' | 'bgp'>('topology')
  const [trafficData, setTrafficData] = useState<any[]>([])
  const isRTL = language === 'fa'

  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  // Mock ISP connections
  const ispConnections: ISPConnection[] = [
    {
      id: 'isp1',
      provider: 'TelecomCo Primary',
      bandwidth: 100,
      utilization: 72,
      latency: 2.3,
      packetLoss: 0.01,
      status: 'active'
    },
    {
      id: 'isp2',
      provider: 'NetProvider Backup',
      bandwidth: 50,
      utilization: 45,
      latency: 3.1,
      packetLoss: 0.02,
      status: 'active'
    },
    {
      id: 'isp3',
      provider: 'GlobalNet Tertiary',
      bandwidth: 25,
      utilization: 20,
      latency: 4.5,
      packetLoss: 0.03,
      status: 'degraded'
    }
  ]

  // Generate network topology
  const generateNetworkTopology = (dc: DataCenter): NetworkNode[] => {
    const nodes: NetworkNode[] = [
      {
        id: `${dc.id}-core-1`,
        name: 'Core Router 1',
        type: 'core',
        status: 'active',
        utilization: 65,
        connections: 8,
        throughput: 80
      },
      {
        id: `${dc.id}-core-2`,
        name: 'Core Router 2',
        type: 'core',
        status: 'active',
        utilization: 58,
        connections: 8,
        throughput: 75
      },
      {
        id: `${dc.id}-dist-1`,
        name: 'Distribution Switch 1',
        type: 'distribution',
        status: 'active',
        utilization: 72,
        connections: 24,
        throughput: 40
      },
      {
        id: `${dc.id}-dist-2`,
        name: 'Distribution Switch 2',
        type: 'distribution',
        status: 'warning',
        utilization: 85,
        connections: 24,
        throughput: 38
      },
      {
        id: `${dc.id}-access-1`,
        name: 'Access Switch 1',
        type: 'access',
        status: 'active',
        utilization: 45,
        connections: 48,
        throughput: 10
      },
      {
        id: `${dc.id}-access-2`,
        name: 'Access Switch 2',
        type: 'access',
        status: 'active',
        utilization: 52,
        connections: 48,
        throughput: 10
      }
    ]
    return nodes
  }

  // Simulate real-time traffic data
  useEffect(() => {
    const generateTrafficData = () => {
      const now = new Date()
      const data = []
      for (let i = 59; i >= 0; i--) {
        const timestamp = new Date(now.getTime() - i * 60000)
        data.push({
          timestamp: timestamp.toISOString(),
          ingress: 50 + Math.random() * 30,
          egress: 45 + Math.random() * 25,
          total: 95 + Math.random() * 55
        })
      }
      return data
    }

    setTrafficData(generateTrafficData())

    const interval = setInterval(() => {
      setTrafficData(prev => {
        const newData = [...prev.slice(1)]
        const last = prev[prev.length - 1]
        newData.push({
          timestamp: new Date().toISOString(),
          ingress: Math.max(20, Math.min(100, last.ingress + (Math.random() - 0.5) * 10)),
          egress: Math.max(20, Math.min(90, last.egress + (Math.random() - 0.5) * 8)),
          total: Math.max(40, Math.min(150, last.total + (Math.random() - 0.5) * 15))
        })
        return newData
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const filteredDataCenters = selectedDC === 'all' 
    ? dataCenters 
    : dataCenters.filter(dc => dc.id === selectedDC)

  // Network Topology View
  const NetworkTopologyView = ({ dc }: { dc: DataCenter }) => {
    const nodes = generateNetworkTopology(dc)

    const getNodeColor = (node: NetworkNode) => {
      if (node.status === 'critical') return '#ef4444'
      if (node.status === 'warning') return '#f59e0b'
      if (node.status === 'offline') return '#6b7280'
      if (node.type === 'core') return '#3b82f6'
      if (node.type === 'distribution') return '#10b981'
      return '#8b5cf6'
    }

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{dc.name} - {t('infrastructure.network.topology')}</h3>
        
        <div className="relative h-96">
          {/* Simplified topology visualization */}
          <svg width="100%" height="100%" viewBox="0 0 800 400">
            {/* ISP Connections */}
            <g>
              {ispConnections.map((isp, idx) => (
                <g key={isp.id}>
                  <rect
                    x={50 + idx * 250}
                    y={20}
                    width={150}
                    height={40}
                    rx={5}
                    fill={theme === 'dark' ? '#374151' : '#e5e7eb'}
                    stroke={isp.status === 'active' ? '#10b981' : '#f59e0b'}
                    strokeWidth={2}
                  />
                  <text
                    x={125 + idx * 250}
                    y={45}
                    textAnchor="middle"
                    fill={textColor}
                    fontSize="12"
                  >
                    {isp.provider}
                  </text>
                  <line
                    x1={125 + idx * 250}
                    y1={60}
                    x2={400}
                    y2={120}
                    stroke={isp.status === 'active' ? '#10b981' : '#f59e0b'}
                    strokeWidth={2}
                    strokeDasharray={isp.status === 'degraded' ? '5,5' : '0'}
                  />
                </g>
              ))}
            </g>

            {/* Core Routers */}
            <g>
              {nodes.filter(n => n.type === 'core').map((node, idx) => (
                <g key={node.id}>
                  <circle
                    cx={350 + idx * 100}
                    cy={150}
                    r={30}
                    fill={getNodeColor(node)}
                  />
                  <text
                    x={350 + idx * 100}
                    y={155}
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Core {idx + 1}
                  </text>
                </g>
              ))}
            </g>

            {/* Distribution Switches */}
            <g>
              {nodes.filter(n => n.type === 'distribution').map((node, idx) => (
                <g key={node.id}>
                  <rect
                    x={300 + idx * 200}
                    y={220}
                    width={100}
                    height={30}
                    rx={5}
                    fill={getNodeColor(node)}
                  />
                  <text
                    x={350 + idx * 200}
                    y={240}
                    textAnchor="middle"
                    fill="white"
                    fontSize="11"
                  >
                    Dist {idx + 1}
                  </text>
                </g>
              ))}
            </g>

            {/* Access Switches */}
            <g>
              {nodes.filter(n => n.type === 'access').map((node, idx) => (
                <g key={node.id}>
                  <rect
                    x={250 + idx * 150}
                    y={300}
                    width={80}
                    height={25}
                    rx={5}
                    fill={getNodeColor(node)}
                  />
                  <text
                    x={290 + idx * 150}
                    y={317}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                  >
                    Access {idx + 1}
                  </text>
                </g>
              ))}
            </g>

            {/* Connection lines */}
            <g>
              <line x1={350} y1={180} x2={350} y2={220} stroke={gridColor} strokeWidth={2} />
              <line x1={450} y1={180} x2={450} y2={220} stroke={gridColor} strokeWidth={2} />
              <line x1={350} y1={250} x2={290} y2={300} stroke={gridColor} strokeWidth={2} />
              <line x1={350} y1={250} x2={440} y2={300} stroke={gridColor} strokeWidth={2} />
              <line x1={500} y1={250} x2={440} y2={300} stroke={gridColor} strokeWidth={2} />
            </g>
          </svg>
        </div>

        {/* Node Details */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
          {nodes.map(node => (
            <div key={node.id} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{node.name}</span>
                <span className={`w-2 h-2 rounded-full ${
                  node.status === 'active' ? 'bg-green-500' :
                  node.status === 'warning' ? 'bg-yellow-500' :
                  node.status === 'critical' ? 'bg-red-500' : 'bg-gray-500'
                }`}></span>
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>{t('infrastructure.network.utilization')}</span>
                  <span className={`font-semibold ${
                    node.utilization > 80 ? 'text-red-500' :
                    node.utilization > 60 ? 'text-yellow-500' : 'text-green-500'
                  }`}>{node.utilization}%</span>
                </div>
                <div className="flex justify-between">
                  <span>{t('infrastructure.network.throughput')}</span>
                  <span>{node.throughput} Gbps</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Traffic Analysis View
  const TrafficAnalysisView = () => {
    const chartData = {
      labels: trafficData.map(d => new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })),
      datasets: [
        {
          label: t('infrastructure.network.ingress'),
          data: trafficData.map(d => d.ingress),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          tension: 0.3
        },
        {
          label: t('infrastructure.network.egress'),
          data: trafficData.map(d => d.egress),
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.3
        },
        {
          label: t('infrastructure.network.total'),
          data: trafficData.map(d => d.total),
          borderColor: '#f59e0b',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          tension: 0.3
        }
      ]
    }

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top' as const,
          labels: {
            color: textColor,
            font: {
              family: isRTL ? 'Vazirmatn' : 'Inter'
            }
          }
        },
        tooltip: {
          mode: 'index' as const,
          intersect: false,
          callbacks: {
            label: function(context: any) {
              return `${context.dataset.label}: ${context.parsed.y.toFixed(1)} Gbps`
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            maxRotation: 45,
            minRotation: 45
          }
        },
        y: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            callback: function(value: any) {
              return value + ' Gbps'
            }
          }
        }
      }
    }

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.network.trafficAnalysis')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.currentIngress')}</p>
            <p className="text-2xl font-bold text-green-500">{trafficData[trafficData.length - 1]?.ingress.toFixed(1)} Gbps</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.currentEgress')}</p>
            <p className="text-2xl font-bold text-blue-500">{trafficData[trafficData.length - 1]?.egress.toFixed(1)} Gbps</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.totalBandwidth')}</p>
            <p className="text-2xl font-bold text-yellow-500">{trafficData[trafficData.length - 1]?.total.toFixed(1)} Gbps</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.peakToday')}</p>
            <p className="text-2xl font-bold">142.3 Gbps</p>
          </div>
        </div>

        <div style={{ height: '400px' }}>
          <Line data={chartData} options={options} />
        </div>

        {/* DDoS Detection */}
        <div className={`mt-6 p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">{t('infrastructure.network.ddosProtection')}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {t('infrastructure.network.ddosStatus')}: {t('infrastructure.network.active')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.threatsBlocked')}</p>
              <p className="text-2xl font-bold text-red-500">1,247</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('infrastructure.network.last24h')}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ISP Connections View
  const ISPConnectionsView = () => {
    const utilizationData = {
      labels: ispConnections.map(isp => isp.provider),
      datasets: [{
        label: t('infrastructure.network.bandwidthUtilization'),
        data: ispConnections.map(isp => isp.utilization),
        backgroundColor: ispConnections.map(isp => 
          isp.status === 'active' ? 'rgba(16, 185, 129, 0.8)' :
          isp.status === 'degraded' ? 'rgba(245, 158, 11, 0.8)' : 'rgba(239, 68, 68, 0.8)'
        ),
        borderColor: ispConnections.map(isp => 
          isp.status === 'active' ? '#10b981' :
          isp.status === 'degraded' ? '#f59e0b' : '#ef4444'
        ),
        borderWidth: 1
      }]
    }

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: function(context: any) {
              return `${context.parsed.y}% utilization`
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor
          }
        },
        y: {
          grid: {
            color: gridColor
          },
          ticks: {
            color: textColor,
            callback: function(value: any) {
              return value + '%'
            }
          },
          max: 100
        }
      }
    }

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.network.ispConnections')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {ispConnections.map(isp => (
            <div key={isp.id} className={`p-4 rounded-lg border ${
              isp.status === 'active' ? 'border-green-500' :
              isp.status === 'degraded' ? 'border-yellow-500' : 'border-red-500'
            } ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold">{isp.provider}</h4>
                <span className={`px-2 py-1 rounded text-xs ${
                  isp.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  isp.status === 'degraded' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {t(`infrastructure.network.status.${isp.status}`)}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.network.bandwidth')}</span>
                  <span className="font-semibold">{isp.bandwidth} Gbps</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.network.latency')}</span>
                  <span className={`font-semibold ${
                    isp.latency > 5 ? 'text-red-500' :
                    isp.latency > 3 ? 'text-yellow-500' : 'text-green-500'
                  }`}>{isp.latency} ms</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">{t('infrastructure.network.packetLoss')}</span>
                  <span className={`font-semibold ${
                    isp.packetLoss > 0.05 ? 'text-red-500' :
                    isp.packetLoss > 0.02 ? 'text-yellow-500' : 'text-green-500'
                  }`}>{isp.packetLoss}%</span>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>{t('infrastructure.network.utilization')}</span>
                    <span>{isp.utilization}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        isp.utilization > 80 ? 'bg-red-500' :
                        isp.utilization > 60 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${isp.utilization}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: '300px' }}>
          <Bar data={utilizationData} options={options} />
        </div>
      </div>
    )
  }

  // BGP Sessions View
  const BGPSessionsView = () => {
    const bgpSessions = [
      { peer: 'AS64512', status: 'established', prefixes: 1247, uptime: '45d 12h' },
      { peer: 'AS64513', status: 'established', prefixes: 892, uptime: '32d 8h' },
      { peer: 'AS64514', status: 'idle', prefixes: 0, uptime: '0' },
      { peer: 'AS64515', status: 'established', prefixes: 2103, uptime: '78d 3h' }
    ]

    return (
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.network.bgpSessions')}</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                <th className="text-left py-3 px-4">{t('infrastructure.network.bgp.peer')}</th>
                <th className="text-left py-3 px-4">{t('infrastructure.network.bgp.status')}</th>
                <th className="text-left py-3 px-4">{t('infrastructure.network.bgp.prefixes')}</th>
                <th className="text-left py-3 px-4">{t('infrastructure.network.bgp.uptime')}</th>
              </tr>
            </thead>
            <tbody>
              {bgpSessions.map((session, idx) => (
                <tr key={idx} className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
                  <td className="py-3 px-4 font-mono">{session.peer}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      session.status === 'established' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">{session.prefixes.toLocaleString()}</td>
                  <td className="py-3 px-4">{session.uptime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.bgp.totalPeers')}</p>
            <p className="text-2xl font-bold">4</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.bgp.activeSessions')}</p>
            <p className="text-2xl font-bold text-green-500">3</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.bgp.totalPrefixes')}</p>
            <p className="text-2xl font-bold">4,242</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-6 ${isRTL ? 'dir-rtl' : ''}`}>
      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <select
          value={selectedDC}
          onChange={(e) => setSelectedDC(e.target.value)}
          className={`px-4 py-2 rounded-lg border ${
            theme === 'dark' 
              ? 'bg-gray-800 border-gray-700 text-white' 
              : 'bg-white border-gray-300 text-gray-900'
          } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
        >
          <option value="all">{t('infrastructure.allDataCenters')}</option>
          {dataCenters.map(dc => (
            <option key={dc.id} value={dc.id}>
              {dc.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          {(['topology', 'traffic', 'isp', 'bgp'] as const).map((view) => (
            <button
              key={view}
              onClick={() => setNetworkView(view)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                networkView === view
                  ? theme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-500 text-white'
                  : theme === 'dark'
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {t(`infrastructure.network.views.${view}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Content based on selected view */}
      {networkView === 'topology' && (
        <div className="space-y-6">
          {filteredDataCenters.map(dc => (
            <NetworkTopologyView key={dc.id} dc={dc} />
          ))}
        </div>
      )}

      {networkView === 'traffic' && <TrafficAnalysisView />}
      {networkView === 'isp' && <ISPConnectionsView />}
      {networkView === 'bgp' && <BGPSessionsView />}

      {/* Cross-connect Inventory */}
      <div className={`p-6 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
        <h3 className="text-lg font-semibold mb-4">{t('infrastructure.network.crossConnects')}</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.totalPorts')}</p>
            <p className="text-2xl font-bold">2,048</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.activePorts')}</p>
            <p className="text-2xl font-bold text-green-500">1,624</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.availablePorts')}</p>
            <p className="text-2xl font-bold text-blue-500">424</p>
          </div>
          <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-100'}`}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('infrastructure.network.portUtilization')}</p>
            <p className="text-2xl font-bold text-yellow-500">79.3%</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NetworkInfrastructure</