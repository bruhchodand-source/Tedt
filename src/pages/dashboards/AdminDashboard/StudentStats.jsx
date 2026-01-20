import React, { useState } from 'react'
import { Users, UserPlus, UserMinus, TrendingUp, TrendingDown, Search, Filter, Download, Eye } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const StudentStats = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterGrade, setFilterGrade] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')
  
  // Mock student statistics data
  const studentStats = {
    totalStudents: 1250,
    newAdmissions: 45,
    droppedOut: 3,
    transferIn: 8,
    transferOut: 5,
    avgAge: 16.2,
    maleStudents: 642,
    femaleStudents: 608,
    attendanceRate: 94.5
  }

  const studentData = [
    { id: 1, name: 'John Doe', grade: '10th', section: 'A', age: 16, gender: 'Male', attendance: 96, status: 'active', parent: 'Jane Doe', contact: '+1234567890' },
    { id: 2, name: 'Sarah Smith', grade: '11th', section: 'B', age: 17, gender: 'Female', attendance: 98, status: 'active', parent: 'Mike Smith', contact: '+1234567891' },
    { id: 3, name: 'Alex Johnson', grade: '9th', section: 'C', age: 15, gender: 'Male', attendance: 89, status: 'active', parent: 'Lisa Johnson', contact: '+1234567892' },
    { id: 4, name: 'Emma Wilson', grade: '12th', section: 'A', age: 18, gender: 'Female', attendance: 95, status: 'active', parent: 'David Wilson', contact: '+1234567893' },
    { id: 5, name: 'Michael Brown', grade: '10th', section: 'B', age: 16, gender: 'Male', attendance: 92, status: 'active', parent: 'Sarah Brown', contact: '+1234567894' },
    { id: 6, name: 'Olivia Davis', grade: '11th', section: 'A', age: 17, gender: 'Female', attendance: 97, status: 'active', parent: 'James Davis', contact: '+1234567895' },
    { id: 7, name: 'James Miller', grade: '9th', section: 'A', age: 15, gender: 'Male', attendance: 88, status: 'active', parent: 'Anna Miller', contact: '+1234567896' },
    { id: 8, name: 'Sophia Garcia', grade: '12th', section: 'C', age: 18, gender: 'Female', attendance: 94, status: 'active', parent: 'Carlos Garcia', contact: '+1234567897' },
  ]

  const gradeDistribution = [
    { grade: '7th', count: 180, percentage: 14.4 },
    { grade: '8th', count: 195, percentage: 15.6 },
    { grade: '9th', count: 210, percentage: 16.8 },
    { grade: '10th', count: 225, percentage: 18.0 },
    { grade: '11th', count: 220, percentage: 17.6 },
    { grade: '12th', count: 220, percentage: 17.6 },
  ]

  const recentAdmissions = [
    { id: 1, name: 'Liam Anderson', grade: '10th', date: '2024-01-15', status: 'enrolled', parent: 'Mark Anderson' },
    { id: 2, name: 'Mia Rodriguez', grade: '9th', date: '2024-01-14', status: 'pending', parent: 'Elena Rodriguez' },
    { id: 3, name: 'Noah Thompson', grade: '11th', date: '2024-01-12', status: 'enrolled', parent: 'Peter Thompson' },
  ]

  const filteredStudents = studentData.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.parent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGrade = filterGrade === 'all' || student.grade === filterGrade
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus
    
    return matchesSearch && matchesGrade && matchesStatus
  })

  const tableColumns = [
    { key: 'name', label: 'Student Name', sortable: true },
    { key: 'grade', label: 'Grade', sortable: true },
    { key: 'section', label: 'Section', sortable: false },
    { key: 'age', label: 'Age', sortable: true },
    { key: 'gender', label: 'Gender', sortable: true },
    { key: 'attendance', label: 'Attendance %', sortable: true, render: (value) => (
      <div className="flex items-center space-x-2">
        <span className={`font-medium ${value >= 95 ? 'text-green-400' : value >= 90 ? 'text-yellow-400' : 'text-red-400'}`}>
          {value}%
        </span>
        <div className="w-16 bg-dark-700 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              value >= 95 ? 'bg-green-500' : value >= 90 ? 'bg-yellow-500' : 'bg-red-500'
            }`}
            style={{ width: `${value}%` }}
          ></div>
        </div>
      </div>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={value === 'active' ? 'success' : 'danger'}>{value}</Badge>
    )},
    { key: 'parent', label: 'Parent', sortable: false },
    { key: 'contact', label: 'Contact', sortable: false },
  ]

  const handleExportData = () => {
    // Mock export functionality
    console.log('Exporting student data...')
  }

  const handleViewDetails = (student) => {
    // Mock view details functionality
    console.log('Viewing details for:', student)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Student Statistics</h1>
          <p className="text-dark-300 mt-2">Monitor student enrollment and performance metrics</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleExportData}>
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Add Student
          </Button>
        </div>
      </div>

      {/* Student Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Students</p>
              <p className="text-2xl font-bold text-white">{studentStats.totalStudents}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <UserPlus className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">New Admissions</p>
              <p className="text-2xl font-bold text-white">{studentStats.newAdmissions}</p>
              <p className="text-xs text-green-400 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                This month
              </p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <UserMinus className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Dropped Out</p>
              <p className="text-2xl font-bold text-white">{studentStats.droppedOut}</p>
              <p className="text-xs text-red-400 flex items-center">
                <TrendingDown className="w-3 h-3 mr-1" />
                This year
              </p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Attendance Rate</p>
              <p className="text-2xl font-bold text-white">{studentStats.attendanceRate}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grade Distribution and Demographics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gradeDistribution.map((grade) => (
                <div key={grade.grade} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-xs">{grade.grade}</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{grade.count} students</p>
                      <p className="text-sm text-dark-400">{grade.percentage}% of total</p>
                    </div>
                  </div>
                  <div className="w-24 bg-dark-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                      style={{ width: `${grade.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Demographics */}
        <Card>
          <CardHeader>
            <CardTitle>Student Demographics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="text-white font-medium mb-4">Gender Distribution</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-dark-300">Male Students</span>
                    <div className="flex items-center space-x-3">
                      <span className="text-white font-medium">{studentStats.maleStudents}</span>
                      <div className="w-20 bg-dark-700 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-blue-500"
                          style={{ width: `${(studentStats.maleStudents / studentStats.totalStudents) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-dark-300">Female Students</span>
                    <div className="flex items-center space-x-3">
                      <span className="text-white font-medium">{studentStats.femaleStudents}</span>
                      <div className="w-20 bg-dark-700 rounded-full h-2">
                        <div
                          className="h-2 rounded-full bg-pink-500"
                          style={{ width: `${(studentStats.femaleStudents / studentStats.totalStudents) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-white font-medium mb-4">Key Metrics</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-dark-800/50">
                    <p className="text-lg font-bold text-white">{studentStats.avgAge}</p>
                    <p className="text-xs text-dark-400">Average Age</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-dark-800/50">
                    <p className="text-lg font-bold text-white">{studentStats.attendanceRate}%</p>
                    <p className="text-xs text-dark-400">Attendance Rate</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Admissions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Admissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAdmissions.map((admission) => (
              <div key={admission.id} className="flex items-center justify-between p-4 rounded-lg bg-dark-800/30 border border-white/5">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">
                      {admission.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{admission.name}</h4>
                    <p className="text-sm text-dark-400">
                      Grade {admission.grade} • {admission.parent}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-dark-400">{new Date(admission.date).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={admission.status === 'enrolled' ? 'success' : 'warning'}>
                    {admission.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Student List with Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Student Directory</CardTitle>
            <div className="flex items-center space-x-3">
              <Input
                placeholder="Search students or parents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon="search"
                className="w-64"
              />
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Grades</option>
                <option value="7th">7th Grade</option>
                <option value="8th">8th Grade</option>
                <option value="9th">9th Grade</option>
                <option value="10th">10th Grade</option>
                <option value="11th">11th Grade</option>
                <option value="12th">12th Grade</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-dark-800/50 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredStudents}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            onRowClick={handleViewDetails}
            emptyMessage="No students found matching your criteria"
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default StudentStats