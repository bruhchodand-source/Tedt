import React, { useState } from 'react'
import { Building, Users, GraduationCap, BarChart3, AlertTriangle, TrendingUp, Activity, Server } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const Overview = () => {
  const [selectedSchool, setSelectedSchool] = useState('main-campus')
  
  // Mock system-wide data
  const systemStats = {
    totalSchools: 5,
    totalStudents: 3420,
    totalTeachers: 185,
    totalStaff: 45,
    systemUptime: '99.9%',
    totalRevenue: 850000,
    activeUsers: 1250,
    systemHealth: 'excellent'
  }

  const schools = [
    { id: 'main-campus', name: 'Main Campus', students: 1250, teachers: 65, status: 'active' },
    { id: 'north-campus', name: 'North Campus', students: 890, teachers: 42, status: 'active' },
    { id: 'south-campus', name: 'South Campus', students: 720, teachers: 38, status: 'active' },
    { id: 'east-campus', name: 'East Campus', students: 380, teachers: 25, status: 'maintenance' },
    { id: 'online-campus', name: 'Online Campus', students: 180, teachers: 15, status: 'active' }
  ]

  const recentSystemEvents = [
    { id: 1, type: 'backup', message: 'Automated backup completed successfully', time: '2 hours ago', status: 'success' },
    { id: 2, type: 'security', message: 'Security scan completed - No threats detected', time: '4 hours ago', status: 'success' },
    { id: 3, type: 'update', message: 'System update deployed to North Campus', time: '1 day ago', status: 'info' },
    { id: 4, type: 'alert', message: 'High server load detected on Main Campus', time: '2 days ago', status: 'warning' },
  ]

  const performanceMetrics = [
    { label: 'CPU Usage', value: 23, status: 'good' },
    { label: 'Memory Usage', value: 67, status: 'warning' },
    { label: 'Storage Usage', value: 45, status: 'good' },
    { label: 'Network I/O', value: 12, status: 'excellent' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">System Overview</h1>
          <p className="text-dark-300 mt-2">Monitor all schools and system health</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedSchool}
            onChange={(e) => setSelectedSchool(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {schools.map(school => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            Real-time Monitor
          </Button>
        </div>
      </div>

      {/* System Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-primary-500/20">
              <Building className="w-6 h-6 text-primary-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Schools</p>
              <p className="text-2xl font-bold text-white">{systemStats.totalSchools}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Users className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Students</p>
              <p className="text-2xl font-bold text-white">{systemStats.totalStudents.toLocaleString()}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-secondary-500/20">
              <GraduationCap className="w-6 h-6 text-secondary-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Teachers</p>
              <p className="text-2xl font-bold text-white">{systemStats.totalTeachers}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <Server className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">System Uptime</p>
              <p className="text-2xl font-bold text-white">{systemStats.systemUptime}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Schools Overview */}
      <Card>
        <CardHeader>
          <CardTitle>School Network Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {schools.map((school) => (
              <div
                key={school.id}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  selectedSchool === school.id
                    ? 'border-primary-500 bg-primary-500/10'
                    : 'border-white/10 hover:border-white/20'
                }`}
                onClick={() => setSelectedSchool(school.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      school.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                    }`}></div>
                    <div>
                      <h3 className="text-white font-medium">{school.name}</h3>
                      <p className="text-sm text-dark-400">
                        {school.students} students • {school.teachers} teachers
                      </p>
                    </div>
                  </div>
                  <Badge variant={school.status === 'active' ? 'success' : 'warning'}>
                    {school.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary-400" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceMetrics.map((metric) => (
                <div key={metric.label} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-white font-medium">{metric.label}</span>
                    <span className="text-dark-400">{metric.value}%</span>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        metric.status === 'excellent' ? 'bg-green-500' :
                        metric.status === 'good' ? 'bg-blue-500' :
                        metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${metric.value}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent System Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2 text-primary-400" />
              Recent Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSystemEvents.map((event) => (
                <div key={event.id} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    event.status === 'success' ? 'bg-green-500' :
                    event.status === 'warning' ? 'bg-yellow-500' :
                    event.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
                  }`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm">{event.message}</p>
                    <p className="text-dark-400 text-xs">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Health Summary */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary-400" />
            System Health Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Excellent</h3>
              <p className="text-sm text-dark-400">Overall System Health</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{systemStats.activeUsers}</h3>
              <p className="text-sm text-dark-400">Active Users (24h)</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">${(systemStats.totalRevenue / 1000).toFixed(0)}K</h3>
              <p className="text-sm text-dark-400">Total Revenue (YTD)</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Overview