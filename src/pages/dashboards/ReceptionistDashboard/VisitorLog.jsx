import React, { useState } from 'react'
import { Phone, Calendar, User, Clock, Search, Filter, Download, Plus, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const VisitorLog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFilter, setDateFilter] = useState('today')
  const [statusFilter, setStatusFilter] = useState('all')
  
  // Mock visitor data
  const visitorStats = {
    totalVisitors: 156,
    todayVisitors: 23,
    checkedIn: 18,
    checkedOut: 21,
    expectedVisitors: 8
  }

  const visitorData = [
    {
      id: 1,
      date: '2024-01-20',
      checkInTime: '09:30 AM',
      checkOutTime: '',
      name: 'Mrs. Sarah Johnson',
      purpose: 'Parent-Teacher Meeting',
      visiting: 'Mrs. Emily Davis (English Teacher)',
      phone: '+1234567890',
      idVerified: true,
      status: 'checked_in',
      visitType: 'scheduled'
    },
    {
      id: 2,
      date: '2024-01-20',
      checkInTime: '10:15 AM',
      checkOutTime: '11:45 AM',
      name: 'Mr. Michael Wilson',
      purpose: 'School Tour',
      visiting: 'Admissions Office',
      phone: '+1234567891',
      idVerified: true,
      status: 'checked_out',
      visitType: 'walk_in'
    },
    {
      id: 3,
      date: '2024-01-20',
      checkInTime: '',
      checkOutTime: '',
      name: 'Dr. Lisa Anderson',
      purpose: 'Medical Check-up',
      visiting: 'School Nurse',
      phone: '+1234567892',
      idVerified: false,
      status: 'expected',
      visitType: 'scheduled'
    },
    {
      id: 4,
      date: '2024-01-20',
      checkInTime: '08:45 AM',
      checkOutTime: '09:15 AM',
      name: 'Ms. Emma Brown',
      purpose: 'Emergency Pickup',
      visiting: 'Grade 5A Student',
      phone: '+1234567893',
      idVerified: true,
      status: 'checked_out',
      visitType: 'emergency'
    },
    {
      id: 5,
      date: '2024-01-20',
      checkInTime: '11:00 AM',
      checkOutTime: '',
      name: 'Mr. James Smith',
      purpose: 'Delivery',
      visiting: 'Main Office',
      phone: '+1234567894',
      idVerified: true,
      status: 'checked_in',
      visitType: 'delivery'
    }
  ]

  const expectedVisitors = [
    {
      id: 6,
      time: '02:00 PM',
      name: 'Dr. Lisa Anderson',
      purpose: 'Medical Check-up',
      visiting: 'School Nurse',
      status: 'expected'
    },
    {
      id: 7,
      time: '03:30 PM',
      name: 'Mrs. Jennifer Wilson',
      purpose: 'Parent Conference',
      visiting: 'Mr. David Lee (Math Teacher)',
      status: 'scheduled'
    }
  ]

  const filteredData = visitorData.filter(visitor => {
    const matchesSearch = visitor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.purpose.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         visitor.visiting.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || visitor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const tableColumns = [
    { key: 'date', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'checkInTime', label: 'Check In', sortable: true, render: (value) => value || '-' },
    { key: 'checkOutTime', label: 'Check Out', sortable: true, render: (value) => value || '-' },
    { key: 'name', label: 'Visitor Name', sortable: true },
    { key: 'purpose', label: 'Purpose', sortable: true },
    { key: 'visiting', label: 'Visiting', sortable: true },
    { key: 'visitType', label: 'Type', sortable: true, render: (value) => (
      <Badge variant={
        value === 'scheduled' ? 'success' :
        value === 'walk_in' ? 'info' :
        value === 'emergency' ? 'danger' : 'warning'
      } size="sm">
        {value.replace('_', ' ')}
      </Badge>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'checked_in' ? 'success' :
        value === 'checked_out' ? 'default' :
        value === 'expected' ? 'warning' : 'danger'
      }>
        {value.replace('_', ' ')}
      </Badge>
    )},
  ]

  const handleCheckIn = (visitorId) => {
    console.log('Checking in visitor:', visitorId)
  }

  const handleCheckOut = (visitorId) => {
    console.log('Checking out visitor:', visitorId)
  }

  const handleGenerateReport = () => {
    console.log('Generating visitor log report')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Visitor Management</h1>
          <p className="text-dark-300 mt-2">Track and manage visitor access to school premises</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleGenerateReport}>
            <Download className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Log Visitor
          </Button>
        </div>
      </div>

      {/* Visitor Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <User className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Visitors</p>
              <p className="text-2xl font-bold text-white">{visitorStats.totalVisitors}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Calendar className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Today's Visitors</p>
              <p className="text-2xl font-bold text-white">{visitorStats.todayVisitors}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <CheckCircle className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Checked In</p>
              <p className="text-2xl font-bold text-white">{visitorStats.checkedIn}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Checked Out</p>
              <p className="text-2xl font-bold text-white">{visitorStats.checkedOut}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <Phone className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Expected</p>
              <p className="text-2xl font-bold text-white">{visitorStats.expectedVisitors}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search visitors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon="search"
          />
        </div>
        
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="this_week">This Week</option>
          <option value="this_month">This Month</option>
        </select>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Status</option>
          <option value="checked_in">Checked In</option>
          <option value="checked_out">Checked Out</option>
          <option value="expected">Expected</option>
        </select>
        
        <Button variant="ghost">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Expected Visitors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-yellow-400" />
              Expected Visitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {expectedVisitors.map((visitor) => (
                <div key={visitor.id} className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium">{visitor.name}</h4>
                    <Badge variant="warning">{visitor.time}</Badge>
                  </div>
                  <p className="text-sm text-dark-300 mb-2">{visitor.purpose}</p>
                  <p className="text-sm text-dark-400 mb-3">Visiting: {visitor.visiting}</p>
                  <Button size="sm" onClick={() => handleCheckIn(visitor.id)}>
                    Check In When Arrives
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="ghost" className="h-auto p-4">
                <div className="text-center">
                  <Plus className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Manual Check In</p>
                </div>
              </Button>
              
              <Button variant="ghost" className="h-auto p-4">
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Check Out</p>
                </div>
              </Button>
              
              <Button variant="ghost" className="h-auto p-4">
                <div className="text-center">
                  <Phone className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Call Internal</p>
                </div>
              </Button>
              
              <Button variant="ghost" className="h-auto p-4">
                <div className="text-center">
                  <User className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">ID Verification</p>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visitor Log Table */}
      <Card>
        <CardHeader>
          <CardTitle>Visitor Log</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No visitor records found"
          />
        </CardContent>
      </Card>

      {/* Visitor Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Visit Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Scheduled</span>
                <span className="text-white">65%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Walk-in</span>
                <span className="text-white">25%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Emergency</span>
                <span className="text-white">10%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Peak Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-dark-300">9:00 AM - 11:00 AM</span>
                <span className="text-white">45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">2:00 PM - 4:00 PM</span>
                <span className="text-white">30%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-dark-300">Other Hours</span>
                <span className="text-white">25%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Security Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">All Secure</h3>
              <p className="text-sm text-dark-400">No security alerts</p>
              <Badge variant="success" className="mt-2">Excellent</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default VisitorLog