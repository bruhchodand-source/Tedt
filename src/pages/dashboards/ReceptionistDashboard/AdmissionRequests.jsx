import React, { useState } from 'react'
import { UserPlus, FileText, CheckCircle, XCircle, Clock, Search, Filter, Download, Plus, Edit } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const AdmissionRequests = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedRequest, setSelectedRequest] = useState(null)
  
  // Mock admission data
  const admissionStats = {
    totalRequests: 35,
    pending: 8,
    approved: 20,
    rejected: 4,
    underReview: 3
  }

  const admissionData = [
    {
      id: 1,
      date: '2024-01-20',
      studentName: 'Emma Johnson',
      parentName: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      phone: '+1234567890',
      grade: '5th Grade',
      previousSchool: 'Riverside Elementary',
      birthDate: '2014-03-15',
      address: '123 Oak Street, Springfield',
      documents: {
        birthCertificate: true,
        previousTranscripts: true,
        medicalRecords: false,
        immunization: true,
        parentId: true
      },
      status: 'pending',
      priority: 'high',
      assignedTo: 'Admissions Officer',
      notes: 'Strong academic background, excellent recommendation letters',
      interviewDate: '2024-01-25',
      interviewTime: '10:00 AM'
    },
    {
      id: 2,
      date: '2024-01-19',
      studentName: 'Michael Chen',
      parentName: 'David Chen',
      email: 'david.chen@email.com',
      phone: '+1234567891',
      grade: '8th Grade',
      previousSchool: 'Valley Middle School',
      birthDate: '2011-07-22',
      address: '456 Pine Avenue, Springfield',
      documents: {
        birthCertificate: true,
        previousTranscripts: true,
        medicalRecords: true,
        immunization: true,
        parentId: true
      },
      status: 'approved',
      priority: 'medium',
      assignedTo: 'Admissions Officer',
      notes: 'All documents complete, student excels in mathematics',
      interviewDate: '2024-01-20',
      interviewTime: '02:00 PM'
    },
    {
      id: 3,
      date: '2024-01-18',
      studentName: 'Sophia Rodriguez',
      parentName: 'Maria Rodriguez',
      email: 'maria.rodriguez@email.com',
      phone: '+1234567892',
      grade: '3rd Grade',
      previousSchool: 'Sunshine Elementary',
      birthDate: '2016-11-08',
      address: '789 Maple Drive, Springfield',
      documents: {
        birthCertificate: true,
        previousTranscripts: true,
        medicalRecords: true,
        immunization: false,
        parentId: true
      },
      status: 'under_review',
      priority: 'high',
      assignedTo: 'Principal',
      notes: 'Waiting for immunization records from previous school',
      interviewDate: '2024-01-24',
      interviewTime: '11:00 AM'
    },
    {
      id: 4,
      date: '2024-01-17',
      studentName: 'James Wilson',
      parentName: 'Robert Wilson',
      email: 'robert.wilson@email.com',
      phone: '+1234567893',
      grade: '10th Grade',
      previousSchool: 'Springfield High',
      birthDate: '2009-05-12',
      address: '321 Elm Street, Springfield',
      documents: {
        birthCertificate: true,
        previousTranscripts: true,
        medicalRecords: true,
        immunization: true,
        parentId: true
      },
      status: 'rejected',
      priority: 'low',
      assignedTo: 'Admissions Officer',
      notes: 'Grade level not available for current year',
      interviewDate: '2024-01-22',
      interviewTime: '03:00 PM'
    },
    {
      id: 5,
      date: '2024-01-16',
      studentName: 'Isabella Martinez',
      parentName: 'Carlos Martinez',
      email: 'carlos.martinez@email.com',
      phone: '+1234567894',
      grade: '6th Grade',
      previousSchool: 'Hillside Elementary',
      birthDate: '2012-09-30',
      address: '654 Cedar Lane, Springfield',
      documents: {
        birthCertificate: true,
        previousTranscripts: true,
        medicalRecords: true,
        immunization: true,
        parentId: true
      },
      status: 'pending',
      priority: 'medium',
      assignedTo: 'Admissions Officer',
      notes: 'Family relocating for work, needs immediate enrollment',
      interviewDate: '2024-01-26',
      interviewTime: '01:00 PM'
    }
  ]

  const filteredData = admissionData.filter(request => {
    const matchesSearch = request.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         request.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || request.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const tableColumns = [
    { key: 'date', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'studentName', label: 'Student Name', sortable: true },
    { key: 'parentName', label: 'Parent Name', sortable: true },
    { key: 'grade', label: 'Grade', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'approved' ? 'success' :
        value === 'pending' ? 'warning' :
        value === 'rejected' ? 'danger' :
        value === 'under_review' ? 'info' : 'default'
      }>
        {value.replace('_', ' ')}
      </Badge>
    )},
    { key: 'priority', label: 'Priority', sortable: true, render: (value) => (
      <Badge variant={value === 'high' ? 'danger' : value === 'medium' ? 'warning' : 'info'} size="sm">
        {value}
      </Badge>
    )},
  ]

  const handleApprove = (requestId) => {
    console.log('Approving admission:', requestId)
  }

  const handleReject = (requestId) => {
    console.log('Rejecting admission:', requestId)
  }

  const handleScheduleInterview = (requestId) => {
    console.log('Scheduling interview for:', requestId)
  }

  const handleViewDetails = (request) => {
    setSelectedRequest(request)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-400'
      case 'pending': return 'text-yellow-400'
      case 'rejected': return 'text-red-400'
      case 'under_review': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  const documentStatus = (documents) => {
    const total = Object.keys(documents).length
    const completed = Object.values(documents).filter(Boolean).length
    return { completed, total, percentage: (completed / total) * 100 }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Admission Requests</h1>
          <p className="text-dark-300 mt-2">Process and manage student admission applications</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Application
          </Button>
        </div>
      </div>

      {/* Admission Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Requests</p>
              <p className="text-2xl font-bold text-white">{admissionStats.totalRequests}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending</p>
              <p className="text-2xl font-bold text-white">{admissionStats.pending}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Approved</p>
              <p className="text-2xl font-bold text-white">{admissionStats.approved}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Rejected</p>
              <p className="text-2xl font-bold text-white">{admissionStats.rejected}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <UserPlus className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Under Review</p>
              <p className="text-2xl font-bold text-white">{admissionStats.underReview}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search students, parents, or emails..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon="search"
          />
        </div>
        
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="under_review">Under Review</option>
        </select>
        
        <Button variant="ghost">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Admission Requests Table */}
      <Card>
        <CardHeader>
          <CardTitle>Admission Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No admission requests found"
          />
        </CardContent>
      </Card>

      {/* Recent High Priority Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-red-400" />
              High Priority Requests
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {admissionData.filter(request => request.priority === 'high').map((request) => {
                const docs = documentStatus(request.documents)
                return (
                  <div key={request.id} className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-white font-medium">{request.studentName}</h4>
                        <p className="text-sm text-dark-400">for {request.parentName}</p>
                      </div>
                      <Badge variant="danger" size="sm">High</Badge>
                    </div>
                    <p className="text-sm text-dark-300 mb-3">Grade: {request.grade}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-dark-400">
                        Documents: {docs.completed}/{docs.total}
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost" onClick={() => handleViewDetails(request)}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" onClick={() => handleApprove(request.id)}>
                          Approve
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Interviews */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-400" />
              Upcoming Interviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {admissionData.filter(request => request.interviewDate && new Date(request.interviewDate) >= new Date()).slice(0, 3).map((request) => (
                <div key={request.id} className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-medium">{request.studentName}</h4>
                      <p className="text-sm text-dark-400">{request.parentName}</p>
                    </div>
                    <Badge variant="info">{request.interviewTime}</Badge>
                  </div>
                  <p className="text-sm text-dark-300 mb-3">
                    Interview: {new Date(request.interviewDate).toLocaleDateString()}
                  </p>
                  <Button size="sm" variant="ghost" onClick={() => handleScheduleInterview(request.id)}>
                    Reschedule Interview
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Plus className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-sm font-medium">New Application</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Bulk Approve</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Schedule Interviews</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="h-auto p-4">
              <div className="text-center">
                <Download className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Generate Report</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AdmissionRequests