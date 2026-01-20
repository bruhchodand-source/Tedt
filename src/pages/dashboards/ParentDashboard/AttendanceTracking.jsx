import React, { useState } from 'react'
import { Clock, User, Calendar, AlertTriangle, CheckCircle, XCircle, Filter, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const AttendanceTracking = () => {
  const [selectedChild, setSelectedChild] = useState('john-doe')
  const [timeRange, setTimeRange] = useState('month')
  const [filterStatus, setFilterStatus] = useState('all')
  
  // Mock attendance data
  const children = [
    { id: 'john-doe', name: 'John Doe', grade: '10th Grade' },
    { id: 'jane-doe', name: 'Jane Doe', grade: '8th Grade' }
  ]

  const attendanceStats = {
    totalDays: 20,
    presentDays: 19,
    absentDays: 1,
    lateDays: 2,
    attendanceRate: 95.0
  }

  const attendanceData = [
    { id: 1, date: '2024-01-20', status: 'present', timeIn: '08:55 AM', timeOut: '03:15 PM', subject: 'Mathematics', remarks: 'On time' },
    { id: 2, date: '2024-01-19', status: 'late', timeIn: '09:15 AM', timeOut: '03:15 PM', subject: 'Science', remarks: 'Late due to traffic' },
    { id: 3, date: '2024-01-18', status: 'present', timeIn: '08:50 AM', timeOut: '03:10 PM', subject: 'English', remarks: 'Early arrival' },
    { id: 4, date: '2024-01-17', status: 'absent', timeIn: '', timeOut: '', subject: 'History', remarks: 'Sick leave - medical certificate provided' },
    { id: 5, date: '2024-01-16', status: 'present', timeIn: '08:58 AM', timeOut: '03:15 PM', subject: 'Physics', remarks: 'On time' },
    { id: 6, date: '2024-01-15', status: 'late', timeIn: '09:05 AM', timeOut: '03:10 PM', subject: 'Mathematics', remarks: 'Late arrival' },
    { id: 7, date: '2024-01-14', status: 'present', timeIn: '08:52 AM', timeOut: '03:12 PM', subject: 'Chemistry', remarks: 'On time' },
    { id: 8, date: '2024-01-13', status: 'present', timeIn: '08:47 AM', timeOut: '03:18 PM', subject: 'Biology', remarks: 'Early departure' },
  ]

  const weeklyAttendance = [
    { week: 'Week 1', rate: 92.5, present: 4, absent: 1, late: 0 },
    { week: 'Week 2', rate: 95.0, present: 4, absent: 0, late: 1 },
    { week: 'Week 3', rate: 100.0, present: 5, absent: 0, late: 0 },
    { week: 'Week 4', rate: 88.9, present: 4, absent: 1, late: 0 },
  ]

  const alerts = [
    { id: 1, type: 'warning', message: 'Student was late 3 times this week', date: '2024-01-19', severity: 'medium' },
    { id: 2, type: 'info', message: 'Perfect attendance last week', date: '2024-01-12', severity: 'low' },
  ]

  const filteredData = attendanceData.filter(record => {
    if (filterStatus === 'all') return true
    return record.status === filterStatus
  })

  const tableColumns = [
    { key: 'date', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'present' ? 'success' :
        value === 'absent' ? 'danger' :
        value === 'late' ? 'warning' : 'default'
      }>
        {value}
      </Badge>
    )},
    { key: 'timeIn', label: 'Time In', sortable: false },
    { key: 'timeOut', label: 'Time Out', sortable: false },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'remarks', label: 'Remarks', sortable: false },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'text-green-400'
      case 'absent': return 'text-red-400'
      case 'late': return 'text-yellow-400'
      default: return 'text-gray-400'
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'border-yellow-500/30 bg-yellow-500/10'
      case 'error': return 'border-red-500/30 bg-red-500/10'
      case 'info': return 'border-blue-500/30 bg-blue-500/10'
      default: return 'border-gray-500/30 bg-gray-500/10'
    }
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      case 'error': return <XCircle className="w-4 h-4 text-red-400" />
      case 'info': return <CheckCircle className="w-4 h-4 text-blue-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const handleExportReport = () => {
    console.log('Exporting attendance report')
  }

  const handleRequestLeave = () => {
    console.log('Requesting leave')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Attendance Tracking</h1>
          <p className="text-dark-300 mt-2">Monitor your child's attendance records and patterns</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleExportReport}>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button onClick={handleRequestLeave}>
            <Calendar className="w-4 h-4 mr-2" />
            Request Leave
          </Button>
        </div>
      </div>

      {/* Child Selector */}
      <div className="flex items-center space-x-4">
        <select
          value={selectedChild}
          onChange={(e) => setSelectedChild(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {children.map(child => (
            <option key={child.id} value={child.id}>{child.name}</option>
          ))}
        </select>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Attendance Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Days</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.totalDays}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Present</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.presentDays}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Absent</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.absentDays}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Late</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.lateDays}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <User className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Attendance Rate</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.attendanceRate}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Attendance Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Weekly Attendance Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyAttendance.map((week) => (
                <div key={week.week} className="flex items-center justify-between p-4 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{week.week}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{week.rate}% Attendance</p>
                      <p className="text-sm text-dark-400">
                        {week.present} present • {week.absent} absent • {week.late} late
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-dark-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          week.rate >= 95 ? 'bg-green-500' :
                          week.rate >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${week.rate}%` }}
                      ></div>
                    </div>
                    <span className={`font-bold text-sm ${
                      week.rate >= 95 ? 'text-green-400' :
                      week.rate >= 85 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {week.rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-primary-400" />
              Attendance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}>
                  <div className="flex items-start space-x-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <p className="text-white text-sm">{alert.message}</p>
                      <p className="text-xs text-dark-400 mt-1">{alert.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Table */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Detailed Attendance Records</h2>
        <div className="flex items-center space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Records</option>
            <option value="present">Present Only</option>
            <option value="absent">Absent Only</option>
            <option value="late">Late Only</option>
          </select>
          <Button variant="ghost" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </div>

      {/* Attendance Records Table */}
      <Card>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No attendance records found"
          />
        </CardContent>
      </Card>

      {/* Attendance Insights */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Attendance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Excellent</h3>
              <p className="text-sm text-dark-400">Attendance Rate</p>
              <p className="text-xs text-green-400 mt-2">95% this month</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">2 Late Days</h3>
              <p className="text-sm text-dark-400">This Month</p>
              <p className="text-xs text-yellow-400 mt-2">Due to traffic</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Consistent</h3>
              <p className="text-sm text-dark-400">Attendance Pattern</p>
              <p className="text-xs text-blue-400 mt-2">Very reliable</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AttendanceTracking