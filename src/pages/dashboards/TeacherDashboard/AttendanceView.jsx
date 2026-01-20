import React, { useState } from 'react'
import { UserCheck, Calendar, Users, Clock, CheckCircle, XCircle, AlertTriangle, Filter, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const AttendanceView = () => {
  const [selectedClass, setSelectedClass] = useState('math-10a')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [filterStatus, setFilterStatus] = useState('all')
  
  // Mock attendance data
  const attendanceStats = {
    totalStudents: 32,
    present: 28,
    absent: 2,
    late: 2,
    attendanceRate: 87.5
  }

  const attendanceData = [
    { id: 1, studentName: 'John Doe', rollNumber: '001', status: 'present', timeIn: '09:00 AM', remarks: '' },
    { id: 2, studentName: 'Sarah Smith', rollNumber: '002', status: 'present', timeIn: '09:05 AM', remarks: 'Late due to traffic' },
    { id: 3, studentName: 'Alex Johnson', rollNumber: '003', status: 'absent', timeIn: '', remarks: 'Sick leave' },
    { id: 4, studentName: 'Emma Wilson', rollNumber: '004', status: 'present', timeIn: '08:55 AM', remarks: '' },
    { id: 5, studentName: 'Michael Brown', rollNumber: '005', status: 'present', timeIn: '09:10 AM', remarks: 'Late' },
    { id: 6, studentName: 'Olivia Davis', rollNumber: '006', status: 'present', timeIn: '09:00 AM', remarks: '' },
    { id: 7, studentName: 'James Miller', rollNumber: '007', status: 'absent', timeIn: '', remarks: 'Family emergency' },
    { id: 8, studentName: 'Sophia Garcia', rollNumber: '008', status: 'present', timeIn: '08:58 AM', remarks: '' },
  ]

  const weeklyAttendance = [
    { day: 'Monday', date: '2024-01-15', rate: 92.5 },
    { day: 'Tuesday', date: '2024-01-16', rate: 89.2 },
    { day: 'Wednesday', date: '2024-01-17', rate: 94.1 },
    { day: 'Thursday', date: '2024-01-18', rate: 87.5 },
    { day: 'Friday', date: '2024-01-19', rate: 91.7 },
  ]

  const filteredData = attendanceData.filter(student => {
    if (filterStatus === 'all') return true
    return student.status === filterStatus
  })

  const tableColumns = [
    { key: 'rollNumber', label: 'Roll No.', sortable: true },
    { key: 'studentName', label: 'Student Name', sortable: true },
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
    { key: 'remarks', label: 'Remarks', sortable: false },
  ]

  const handleMarkAllPresent = () => {
    console.log('Marking all students as present')
  }

  const handleMarkAllAbsent = () => {
    console.log('Marking all students as absent')
  }

  const handleExportAttendance = () => {
    console.log('Exporting attendance report')
  }

  const getAttendanceColor = (rate) => {
    if (rate >= 95) return 'text-green-400'
    if (rate >= 85) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Attendance Management</h1>
          <p className="text-dark-300 mt-2">Track and manage student attendance</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleExportAttendance}>
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <UserCheck className="w-4 h-4 mr-2" />
            Bulk Actions
          </Button>
        </div>
      </div>

      {/* Attendance Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Students</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.totalStudents}</p>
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
              <p className="text-2xl font-bold text-white">{attendanceStats.present}</p>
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
              <p className="text-2xl font-bold text-white">{attendanceStats.absent}</p>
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
              <p className="text-2xl font-bold text-white">{attendanceStats.late}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <UserCheck className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Attendance Rate</p>
              <p className="text-2xl font-bold text-white">{attendanceStats.attendanceRate}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-400" />
              Weekly Attendance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {weeklyAttendance.map((day) => (
                <div key={day.day} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{day.day.slice(0, 3)}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{day.day}</p>
                      <p className="text-sm text-dark-400">{day.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-dark-700 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          day.rate >= 95 ? 'bg-green-500' :
                          day.rate >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${day.rate}%` }}
                      ></div>
                    </div>
                    <span className={`font-bold text-sm ${getAttendanceColor(day.rate)}`}>
                      {day.rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-primary-400" />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button 
                variant="ghost" 
                className="w-full justify-start h-auto p-4"
                onClick={handleMarkAllPresent}
              >
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Mark All Present</p>
                </div>
              </Button>
              
              <Button 
                variant="ghost" 
                className="w-full justify-start h-auto p-4"
                onClick={handleMarkAllAbsent}
              >
                <div className="text-center">
                  <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Mark All Absent</p>
                </div>
              </Button>
            </div>
            
            <div className="pt-4 border-t border-white/10">
              <h4 className="text-white font-medium mb-3">Attendance Filters</h4>
              <div className="space-y-3">
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="math-10a">Mathematics 10A</option>
                  <option value="math-10b">Mathematics 10B</option>
                  <option value="math-11a">Mathematics 11A</option>
                  <option value="math-11b">Mathematics 11B</option>
                </select>
                
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="all">All Students</option>
                  <option value="present">Present Only</option>
                  <option value="absent">Absent Only</option>
                  <option value="late">Late Only</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <UserCheck className="w-5 h-5 mr-2 text-primary-400" />
              Today's Attendance - {selectedClass.replace('-', ' ').toUpperCase()}
            </CardTitle>
            <div className="flex items-center space-x-3">
              <Badge variant="success" size="sm">
                {filteredData.filter(s => s.status === 'present').length} Present
              </Badge>
              <Badge variant="danger" size="sm">
                {filteredData.filter(s => s.status === 'absent').length} Absent
              </Badge>
              <Badge variant="warning" size="sm">
                {filteredData.filter(s => s.status === 'late').length} Late
              </Badge>
            </div>
          </div>
        </CardHeader>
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
    </div>
  )
}

export default AttendanceView