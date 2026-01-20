import React, { useState } from 'react'
import { Server, Database, Wifi, HardDrive, Cpu, MemoryStick, Activity, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const SystemHealth = () => {
  const [timeRange, setTimeRange] = useState('24h')
  
  // Mock system health data
  const systemMetrics = {
    cpu: { value: 23, status: 'good', trend: 'up' },
    memory: { value: 67, status: 'warning', trend: 'stable' },
    storage: { value: 45, status: 'good', trend: 'down' },
    network: { value: 12, status: 'excellent', trend: 'stable' }
  }

  const serverStatus = [
    { id: 1, name: 'Main Server', ip: '192.168.1.10', status: 'online', uptime: '99.9%', load: 'Low', location: 'Main Campus' },
    { id: 2, name: 'Backup Server', ip: '192.168.1.11', status: 'online', uptime: '98.7%', load: 'Very Low', location: 'Main Campus' },
    { id: 3, name: 'Database Server', ip: '192.168.1.12', status: 'online', uptime: '99.5%', load: 'Medium', location: 'Main Campus' },
    { id: 4, name: 'File Server', ip: '192.168.1.13', status: 'maintenance', uptime: '0%', load: 'N/A', location: 'Main Campus' },
    { id: 5, name: 'Cache Server', ip: '192.168.1.14', status: 'online', uptime: '99.8%', load: 'Low', location: 'Main Campus' }
  ]

  const logs = [
    { id: 1, timestamp: '2024-01-20 14:30:15', level: 'INFO', message: 'Database backup completed successfully', source: 'backup-service' },
    { id: 2, timestamp: '2024-01-20 14:25:42', level: 'WARNING', message: 'High memory usage detected on cache server', source: 'monitoring' },
    { id: 3, timestamp: '2024-01-20 14:20:18', level: 'ERROR', message: 'Failed to connect to file server', source: 'connectivity' },
    { id: 4, timestamp: '2024-01-20 14:15:33', level: 'INFO', message: 'User authentication successful', source: 'auth-service' },
    { id: 5, timestamp: '2024-01-20 14:10:07', level: 'INFO', message: 'System update deployed to North Campus', source: 'deployment' },
  ]

  const alerts = [
    { id: 1, type: 'warning', message: 'File server is currently under maintenance', severity: 'medium', time: '10 minutes ago' },
    { id: 2, type: 'info', message: 'Scheduled maintenance window starts at 2:00 AM', severity: 'low', time: '1 hour ago' },
    { id: 3, type: 'success', message: 'All systems operational', severity: 'low', time: '2 hours ago' },
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'maintenance': return <Clock className="w-5 h-5 text-yellow-400" />
      case 'offline': return <AlertTriangle className="w-5 h-5 text-red-400" />
      default: return <AlertTriangle className="w-5 h-5 text-gray-400" />
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return 'success'
      case 'maintenance': return 'warning'
      case 'offline': return 'danger'
      default: return 'default'
    }
  }

  const getMetricColor = (status) => {
    switch (status) {
      case 'excellent': return 'bg-green-500'
      case 'good': return 'bg-blue-500'
      case 'warning': return 'bg-yellow-500'
      case 'critical': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">System Health</h1>
          <p className="text-dark-300 mt-2">Monitor system performance and health metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
          </select>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* System Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats">
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Cpu className="w-6 h-6 text-primary-400" />
                <span className="text-white font-medium">CPU Usage</span>
              </div>
              <Badge variant={systemMetrics.cpu.status === 'good' ? 'success' : 'warning'}>
                {systemMetrics.cpu.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-2xl font-bold text-white">{systemMetrics.cpu.value}%</span>
                <span className="text-sm text-dark-400">
                  {systemMetrics.cpu.trend === 'up' ? '↗' : systemMetrics.cpu.trend === 'down' ? '↘' : '→'}
                </span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getMetricColor(systemMetrics.cpu.status)}`}
                  style={{ width: `${systemMetrics.cpu.value}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats">
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MemoryStick className="w-6 h-6 text-secondary-400" />
                <span className="text-white font-medium">Memory Usage</span>
              </div>
              <Badge variant={systemMetrics.memory.status === 'good' ? 'success' : 'warning'}>
                {systemMetrics.memory.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-2xl font-bold text-white">{systemMetrics.memory.value}%</span>
                <span className="text-sm text-dark-400">
                  {systemMetrics.memory.trend === 'up' ? '↗' : systemMetrics.memory.trend === 'down' ? '↘' : '→'}
                </span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getMetricColor(systemMetrics.memory.status)}`}
                  style={{ width: `${systemMetrics.memory.value}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats">
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <HardDrive className="w-6 h-6 text-green-400" />
                <span className="text-white font-medium">Storage Usage</span>
              </div>
              <Badge variant={systemMetrics.storage.status === 'good' ? 'success' : 'warning'}>
                {systemMetrics.storage.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-2xl font-bold text-white">{systemMetrics.storage.value}%</span>
                <span className="text-sm text-dark-400">
                  {systemMetrics.storage.trend === 'up' ? '↗' : systemMetrics.storage.trend === 'down' ? '↘' : '→'}
                </span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getMetricColor(systemMetrics.storage.status)}`}
                  style={{ width: `${systemMetrics.storage.value}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats">
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Wifi className="w-6 h-6 text-cyan-400" />
                <span className="text-white font-medium">Network I/O</span>
              </div>
              <Badge variant={systemMetrics.network.status === 'excellent' ? 'success' : 'warning'}>
                {systemMetrics.network.status}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-2xl font-bold text-white">{systemMetrics.network.value}%</span>
                <span className="text-sm text-dark-400">
                  {systemMetrics.network.trend === 'up' ? '↗' : systemMetrics.network.trend === 'down' ? '↘' : '→'}
                </span>
              </div>
              <div className="w-full bg-dark-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${getMetricColor(systemMetrics.network.status)}`}
                  style={{ width: `${systemMetrics.network.value}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Server Status Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Server className="w-5 h-5 mr-2 text-primary-400" />
            Server Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">Server</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">IP Address</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">Uptime</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">Load</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-dark-300">Location</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {serverStatus.map((server) => (
                  <tr key={server.id} className="hover:bg-white/5">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(server.status)}
                        <span className="text-white font-medium">{server.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-dark-300 font-mono text-sm">{server.ip}</td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusColor(server.status)}>{server.status}</Badge>
                    </td>
                    <td className="py-4 px-4 text-dark-300">{server.uptime}</td>
                    <td className="py-4 px-4">
                      <span className={`text-sm ${
                        server.load === 'Very Low' || server.load === 'Low' ? 'text-green-400' :
                        server.load === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {server.load}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-dark-300">{server.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Logs */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Database className="w-5 h-5 mr-2 text-primary-400" />
              System Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {logs.map((log) => (
                <div key={log.id} className="p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge 
                        variant={
                          log.level === 'ERROR' ? 'danger' :
                          log.level === 'WARNING' ? 'warning' : 'info'
                        }
                        size="sm"
                      >
                        {log.level}
                      </Badge>
                      <span className="text-xs text-dark-400 font-mono">{log.timestamp}</span>
                    </div>
                  </div>
                  <p className="text-white text-sm mb-1">{log.message}</p>
                  <p className="text-xs text-dark-400">{log.source}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-primary-400" />
              Active Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border ${
                  alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                  alert.type === 'error' ? 'bg-red-500/10 border-red-500/30' :
                  alert.type === 'success' ? 'bg-green-500/10 border-green-500/30' :
                  'bg-blue-500/10 border-blue-500/30'
                }`}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-white text-sm font-medium mb-1">{alert.message}</p>
                      <div className="flex items-center space-x-3">
                        <Badge 
                          variant={
                            alert.severity === 'high' ? 'danger' :
                            alert.severity === 'medium' ? 'warning' : 'info'
                          }
                          size="sm"
                        >
                          {alert.severity}
                        </Badge>
                        <span className="text-xs text-dark-400">{alert.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default SystemHealth