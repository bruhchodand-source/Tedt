import React, { useState } from 'react'
import { BookMarked, Clock, CheckCircle, XCircle, AlertTriangle, Calendar, Download, Upload } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const HomeworkList = () => {
  const [selectedSubject, setSelectedSubject] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  
  // Mock homework data
  const homeworkStats = {
    totalAssignments: 8,
    completed: 5,
    pending: 2,
    overdue: 1,
    averageScore: 87.5
  }

  const homeworkList = [
    {
      id: 1,
      title: 'Algebra Equations Practice Set',
      subject: 'Mathematics',
      teacher: 'Mrs. Johnson',
      assignedDate: '2024-01-18',
      dueDate: '2024-01-25',
      status: 'completed',
      score: 92,
      maxScore: 100,
      submittedDate: '2024-01-24',
      feedback: 'Excellent work on all problems!',
      priority: 'normal'
    },
    {
      id: 2,
      title: 'Chemistry Lab Report - Acid-Base Titration',
      subject: 'Science',
      teacher: 'Mr. Wilson',
      assignedDate: '2024-01-19',
      dueDate: '2024-01-26',
      status: 'pending',
      score: null,
      maxScore: 100,
      submittedDate: null,
      feedback: '',
      priority: 'high'
    },
    {
      id: 3,
      title: 'Essay: Character Analysis - Hamlet',
      subject: 'English',
      teacher: 'Ms. Davis',
      assignedDate: '2024-01-15',
      dueDate: '2024-01-22',
      status: 'overdue',
      score: null,
      maxScore: 100,
      submittedDate: null,
      feedback: '',
      priority: 'high'
    },
    {
      id: 4,
      title: 'World War II Timeline Project',
      subject: 'History',
      teacher: 'Mr. Brown',
      assignedDate: '2024-01-17',
      dueDate: '2024-01-30',
      status: 'in-progress',
      score: null,
      maxScore: 100,
      submittedDate: null,
      feedback: '',
      priority: 'normal'
    },
    {
      id: 5,
      title: 'Physics Problem Set - Kinematics',
      subject: 'Science',
      teacher: 'Mr. Taylor',
      assignedDate: '2024-01-20',
      dueDate: '2024-01-27',
      status: 'pending',
      score: null,
      maxScore: 100,
      submittedDate: null,
      feedback: '',
      priority: 'normal'
    },
    {
      id: 6,
      title: 'Creative Writing - Short Story',
      subject: 'English',
      teacher: 'Ms. Davis',
      assignedDate: '2024-01-16',
      dueDate: '2024-01-23',
      status: 'completed',
      score: 88,
      maxScore: 100,
      submittedDate: '2024-01-22',
      feedback: 'Great creativity! Well written.',
      priority: 'normal'
    }
  ]

  const subjects = ['all', 'Mathematics', 'Science', 'English', 'History', 'Physics']

  const filteredHomework = homeworkList.filter(hw => {
    const matchesSubject = selectedSubject === 'all' || hw.subject === selectedSubject
    const matchesStatus = selectedStatus === 'all' || hw.status === selectedStatus
    return matchesSubject && matchesStatus
  })

  const tableColumns = [
    { key: 'title', label: 'Assignment', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'dueDate', label: 'Due Date', sortable: true, render: (value) => {
      const dueDate = new Date(value)
      const today = new Date()
      const isOverdue = dueDate < today
      
      return (
        <span className={isOverdue ? 'text-red-400' : 'text-white'}>
          {dueDate.toLocaleDateString()}
          {isOverdue && (
            <Badge variant="danger" size="sm" className="ml-2">Overdue</Badge>
          )}
        </span>
      )
    }},
    { key: 'status', label: 'Status', sortable: true, render: (value) => {
      const getStatusColor = (status) => {
        switch (status) {
          case 'completed': return 'success'
          case 'pending': return 'warning'
          case 'in-progress': return 'info'
          case 'overdue': return 'danger'
          default: return 'default'
        }
      }
      
      return <Badge variant={getStatusColor(value)}>{value}</Badge>
    }},
    { key: 'score', label: 'Score', sortable: true, render: (value, row) => {
      if (value === null) return <span className="text-dark-400">Not graded</span>
      return <span className="text-white font-medium">{value}/{row.maxScore}</span>
    }},
    { key: 'priority', label: 'Priority', sortable: true, render: (value) => (
      <Badge variant={value === 'high' ? 'danger' : 'info'} size="sm">{value}</Badge>
    )},
  ]

  const handleSubmitAssignment = (assignmentId) => {
    console.log('Submitting assignment:', assignmentId)
  }

  const handleDownloadAssignment = (assignmentId) => {
    console.log('Downloading assignment:', assignmentId)
  }

  const handleViewFeedback = (assignmentId) => {
    console.log('Viewing feedback for:', assignmentId)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-400" />
      case 'pending': return <Clock className="w-5 h-5 text-yellow-400" />
      case 'in-progress': return <BookMarked className="w-5 h-5 text-blue-400" />
      case 'overdue': return <XCircle className="w-5 h-5 text-red-400" />
      default: return <AlertTriangle className="w-5 h-5 text-gray-400" />
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">My Homework</h1>
          <p className="text-dark-300 mt-2">Track and submit your assignments</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Export Grades
          </Button>
          <Button>
            <Upload className="w-4 h-4 mr-2" />
            Submit Assignment
          </Button>
        </div>
      </div>

      {/* Homework Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <BookMarked className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Assignments</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.totalAssignments}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Completed</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.completed}</p>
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
              <p className="text-2xl font-bold text-white">{homeworkStats.pending}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <XCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Overdue</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.overdue}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <BookMarked className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Average Score</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.averageScore}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          {subjects.map(subject => (
            <option key={subject} value={subject}>
              {subject === 'all' ? 'All Subjects' : subject}
            </option>
          ))}
        </select>
        
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      {/* Homework List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BookMarked className="w-5 h-5 mr-2 text-primary-400" />
            Assignment List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredHomework}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No assignments found"
          />
        </CardContent>
      </Card>

      {/* Assignment Details Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Submissions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-primary-400" />
              Recent Submissions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {homeworkList.filter(hw => hw.status === 'completed').slice(0, 3).map((hw) => (
                <div key={hw.id} className="p-4 rounded-xl bg-dark-800/30 border border-white/5">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-medium">{hw.title}</h4>
                      <p className="text-sm text-dark-400">{hw.subject} • {hw.teacher}</p>
                      <p className="text-xs text-dark-400 mt-1">
                        Submitted: {hw.submittedDate ? new Date(hw.submittedDate).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">{hw.score}/{hw.maxScore}</p>
                      <Badge variant="success" size="sm">Completed</Badge>
                    </div>
                  </div>
                  {hw.feedback && (
                    <div className="mt-3 p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                      <p className="text-sm text-green-400">Teacher Feedback:</p>
                      <p className="text-sm text-white mt-1">{hw.feedback}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-primary-400" />
              Upcoming Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {homeworkList.filter(hw => hw.status === 'pending' || hw.status === 'in-progress').slice(0, 3).map((hw) => {
                const daysUntilDue = Math.ceil((new Date(hw.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
                const isUrgent = daysUntilDue <= 2
                
                return (
                  <div key={hw.id} className={`p-4 rounded-xl border ${
                    isUrgent ? 'bg-red-500/10 border-red-500/30' : 'bg-dark-800/30 border-white/5'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-white font-medium">{hw.title}</h4>
                        <p className="text-sm text-dark-400">{hw.subject} • {hw.teacher}</p>
                        <p className={`text-sm mt-1 ${isUrgent ? 'text-red-400' : 'text-dark-400'}`}>
                          Due: {new Date(hw.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <Badge variant={hw.status === 'pending' ? 'warning' : 'info'} size="sm">
                          {hw.status}
                        </Badge>
                        {isUrgent && (
                          <Badge variant="danger" size="sm" className="mt-1">Urgent</Badge>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button size="sm" variant="ghost">
                        <Upload className="w-4 h-4 mr-1" />
                        Submit
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default HomeworkList