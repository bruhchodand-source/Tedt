import React, { useState } from 'react'
import { MessageSquare, Phone, Calendar, Mail, Filter, Search, Plus, Edit, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Input } from '@components/common/Input'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const InquiryForms = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedInquiry, setSelectedInquiry] = useState(null)
  
  // Mock inquiry data
  const inquiryStats = {
    totalInquiries: 45,
    newInquiries: 8,
    pending: 12,
    responded: 25,
    converted: 15
  }

  const inquiryData = [
    {
      id: 1,
      date: '2024-01-20',
      inquiryType: 'admission',
      name: 'Jennifer Smith',
      email: 'j.smith@email.com',
      phone: '+1234567890',
      childName: 'Emily Smith',
      childAge: 10,
      grade: '4th Grade',
      message: 'Interested in enrollment for my daughter. She is currently in 3rd grade and we are moving to the area.',
      status: 'new',
      priority: 'high',
      assignedTo: 'Receptionist Team',
      followUpDate: '2024-01-22'
    },
    {
      id: 2,
      date: '2024-01-19',
      inquiryType: 'general',
      name: 'Michael Johnson',
      email: 'm.johnson@email.com',
      phone: '+1234567891',
      childName: 'Tommy Johnson',
      childAge: 12,
      grade: '6th Grade',
      message: 'Looking for information about the school programs and extracurricular activities.',
      status: 'responded',
      priority: 'medium',
      assignedTo: 'John Davis',
      followUpDate: '2024-01-25'
    },
    {
      id: 3,
      date: '2024-01-18',
      inquiryType: 'tour',
      name: 'Sarah Williams',
      email: 's.williams@email.com',
      phone: '+1234567892',
      childName: 'Lily Williams',
      childAge: 8,
      grade: '2nd Grade',
      message: 'Would like to schedule a campus tour for my daughter who will be starting kindergarten next year.',
      status: 'pending',
      priority: 'high',
      assignedTo: 'Receptionist Team',
      followUpDate: '2024-01-21'
    },
    {
      id: 4,
      date: '2024-01-17',
      inquiryType: 'admission',
      name: 'Robert Brown',
      email: 'r.brown@email.com',
      phone: '+1234567893',
      childName: 'Charlie Brown',
      childAge: 14,
      grade: '8th Grade',
      message: 'Interested in transferring my son to your school. He is currently in 7th grade with excellent grades.',
      status: 'converted',
      priority: 'high',
      assignedTo: 'Jane Miller',
      followUpDate: null
    },
    {
      id: 5,
      date: '2024-01-16',
      inquiryType: 'general',
      name: 'Lisa Davis',
      email: 'l.davis@email.com',
      phone: '+1234567894',
      childName: 'Emma Davis',
      childAge: 6,
      grade: 'Kindergarten',
      message: 'Questions about kindergarten enrollment process and required documents.',
      status: 'pending',
      priority: 'medium',
      assignedTo: 'John Davis',
      followUpDate: '2024-01-23'
    }
  ]

  const inquiryTypes = ['all', 'admission', 'general', 'tour', 'transfer', 'scholarship']

  const filteredData = inquiryData.filter(inquiry => {
    const matchesSearch = inquiry.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.childName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inquiry.message.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || inquiry.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const tableColumns = [
    { key: 'date', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'inquiryType', label: 'Type', sortable: true, render: (value) => (
      <Badge variant="info">{value}</Badge>
    )},
    { key: 'name', label: 'Parent Name', sortable: true },
    { key: 'childName', label: 'Child Name', sortable: true },
    { key: 'childAge', label: 'Age', sortable: true },
    { key: 'grade', label: 'Grade', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'new' ? 'danger' :
        value === 'pending' ? 'warning' :
        value === 'responded' ? 'info' :
        value === 'converted' ? 'success' : 'default'
      }>
        {value}
      </Badge>
    )},
    { key: 'priority', label: 'Priority', sortable: true, render: (value) => (
      <Badge variant={value === 'high' ? 'danger' : value === 'medium' ? 'warning' : 'info'} size="sm">
        {value}
      </Badge>
    )},
  ]

  const handleViewDetails = (inquiry) => {
    setSelectedInquiry(inquiry)
  }

  const handleFollowUp = (inquiryId) => {
    console.log('Following up inquiry:', inquiryId)
  }

  const handleMarkResponded = (inquiryId) => {
    console.log('Marking as responded:', inquiryId)
  }

  const handleConvertToAdmission = (inquiryId) => {
    console.log('Converting to admission:', inquiryId)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-blue-400'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Inquiry Management</h1>
          <p className="text-dark-300 mt-2">Handle student inquiries and admission requests</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Inquiry
          </Button>
        </div>
      </div>

      {/* Inquiry Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Inquiries</p>
              <p className="text-2xl font-bold text-white">{inquiryStats.totalInquiries}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <MessageSquare className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">New Inquiries</p>
              <p className="text-2xl font-bold text-white">{inquiryStats.newInquiries}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-yellow-500/20">
              <Calendar className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending</p>
              <p className="text-2xl font-bold text-white">{inquiryStats.pending}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Phone className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Responded</p>
              <p className="text-2xl font-bold text-white">{inquiryStats.responded}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <MessageSquare className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Converted</p>
              <p className="text-2xl font-bold text-white">{inquiryStats.converted}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search inquiries..."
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
          <option value="new">New</option>
          <option value="pending">Pending</option>
          <option value="responded">Responded</option>
          <option value="converted">Converted</option>
        </select>
        
        <select
          value="all"
          onChange={() => {}}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Types</option>
          {inquiryTypes.slice(1).map(type => (
            <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
          ))}
        </select>
        
        <Button variant="ghost">
          <Filter className="w-4 h-4 mr-2" />
          More Filters
        </Button>
      </div>

      {/* Inquiries Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inquiry Records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredData}
            columns={tableColumns}
            searchable={false}
            sortable={true}
            emptyMessage="No inquiries found"
          />
        </CardContent>
      </Card>

      {/* Recent High Priority Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-red-400" />
              High Priority Inquiries
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {inquiryData.filter(inquiry => inquiry.priority === 'high').slice(0, 3).map((inquiry) => (
                <div key={inquiry.id} className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-medium">{inquiry.name}</h4>
                      <p className="text-sm text-dark-400">for {inquiry.childName} ({inquiry.childAge} years)</p>
                    </div>
                    <Badge variant="danger" size="sm">High</Badge>
                  </div>
                  <p className="text-sm text-dark-300 mb-3 line-clamp-2">{inquiry.message}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-dark-400">
                      {new Date(inquiry.date).toLocaleDateString()}
                    </span>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" onClick={() => handleViewDetails(inquiry)}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleFollowUp(inquiry.id)}>
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Follow-up Reminders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-yellow-400" />
              Follow-up Reminders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {inquiryData.filter(inquiry => inquiry.followUpDate && new Date(inquiry.followUpDate) <= new Date()).slice(0, 3).map((inquiry) => (
                <div key={inquiry.id} className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-medium">{inquiry.name}</h4>
                      <p className="text-sm text-dark-400">for {inquiry.childName}</p>
                    </div>
                    <Badge variant="warning" size="sm">Due</Badge>
                  </div>
                  <p className="text-sm text-dark-300 mb-3">
                    Follow-up date: {new Date(inquiry.followUpDate).toLocaleDateString()}
                  </p>
                  <Button size="sm" onClick={() => handleFollowUp(inquiry.id)}>
                    Follow Up Now
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default InquiryForms