import React, { useState } from 'react'
import { ClipboardList, Calendar, Users, Clock, CheckCircle, XCircle, AlertTriangle, Plus, Edit, Download } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const HomeworkView = () => {
  const [selectedClass, setSelectedClass] = useState('math-10a')
  const [viewMode, setViewMode] = useState('assignments')
  
  // Mock homework data
  const homeworkStats = {
    totalAssignments: 12,
    pendingSubmission: 8,
    graded: 15,
    overdue: 3,
    averageScore: 84.5
  }

  const assignments = [
    { 
      id: 1, 
      title: 'Algebra Equations Worksheet', 
      class: 'Math 10A', 
      subject: 'Mathematics', 
      dueDate: '2024-01-25', 
      assignedDate: '2024-01-18', 
      status: 'active', 
      submissions: 28, 
      totalStudents: 32,
      maxScore: 100
    },
    { 
      id: 2, 
      title: 'Geometry Proofs', 
      class: 'Math 10A', 
      subject: 'Mathematics', 
      dueDate: '2024-01-22', 
      assignedDate: '2024-01-15', 
      status: 'overdue', 
      submissions: 25, 
      totalStudents: 32,
      maxScore: 100
    },
    { 
      id: 3, 
      title: 'Calculus Limits', 
      class: 'Math 11A', 
      subject: 'Mathematics', 
      dueDate: '2024-01-28', 
      assignedDate: '2024-01-20', 
      status: 'active', 
      submissions: 18, 
      totalStudents: 30,
      maxScore: 100
    },
  ]

  const submissions = [
    { 
      id: 1, 
      studentName: 'John Doe', 
      assignmentTitle: 'Algebra Equations Worksheet', 
      submittedDate: '2024-01-24', 
      status: 'submitted', 
      score: 92, 
      graded: true, 
      feedback: 'Excellent work! Well done.' 
    },
    { 
      id: 2, 
      studentName: 'Sarah Smith', 
      assignmentTitle: 'Algebra Equations Worksheet', 
      submittedDate: '2024-01-23', 
      status: 'submitted', 
      score: null, 
      graded: false, 
      feedback: '' 
    },
    { 
      id: 3, 
      studentName: 'Alex Johnson', 
      assignmentTitle: 'Geometry Proofs', 
      submittedDate: '2024-01-21', 
      status: 'late', 
      score: 78, 
      graded: true, 
      feedback: 'Good attempt, but missing some steps.' 
    },
    { 
      id: 4, 
      studentName: 'Emma Wilson', 
      assignmentTitle: 'Algebra Equations Worksheet', 
      submittedDate: '', 
      status: 'missing', 
      score: null, 
      graded: false, 
      feedback: '' 
    },
  ]

  const filteredSubmissions = submissions.filter(submission => {
    if (viewMode === 'submissions') {
      return submission.assignmentTitle.includes(selectedClass.replace('math', '').toUpperCase())
    }
    return true
  })

  const tableColumns = viewMode === 'assignments' ? [
    { key: 'title', label: 'Assignment', sortable: true },
    { key: 'class', label: 'Class', sortable: true },
    { key: 'dueDate', label: 'Due Date', sortable: true, render: (value) => (
      <span className={`${
        new Date(value) < new Date() ? 'text-red-400' : 'text-white'
      }`}>
        {new Date(value).toLocaleDateString()}
      </span>
    )},
    { key: 'submissions', label: 'Submissions', sortable: true, render: (value, row) => (
      <div className="flex items-center space-x-2">
        <span className="text-white">{value}</span>
        <span className="text-dark-400">/</span>
        <span className="text-dark-400">{row.totalStudents}</span>
      </div>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'active' ? 'success' :
        value === 'overdue' ? 'danger' :
        value === 'completed' ? 'default' : 'warning'
      }>
        {value}
      </Badge>
    )},
    { key: 'actions', label: 'Actions', sortable: false, render: () => (
      <div className="flex items-center space-x-2">
        <Button size="sm" variant="ghost">
          <Edit className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost">
          <Download className="w-4 h-4" />
        </Button>
      </div>
    )}
  ] : [
    { key: 'studentName', label: 'Student', sortable: true },
    { key: 'assignmentTitle', label: 'Assignment', sortable: true },
    { key: 'submittedDate', label: 'Submitted', sortable: true, render: (value) => (
      value ? new Date(value).toLocaleDateString() : '-'
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={
        value === 'submitted' ? 'success' :
        value === 'late' ? 'warning' :
        value === 'missing' ? 'danger' : 'default'
      }>
        {value}
      </Badge>
    )},
    { key: 'score', label: 'Score', sortable: true, render: (value, row) => (
      <span className={row.graded ? 'text-white' : 'text-dark-400'}>
        {row.graded ? `${value}/${row.maxScore || 100}` : 'Not graded'}
      </span>
    )},
    { key: 'feedback', label: 'Feedback', sortable: false, render: (value) => (
      <span className="text-dark-400 text-sm">
        {value || 'No feedback'}
      </span>
    )},
  ]

  const handleCreateAssignment = () => {
    console.log('Creating new assignment')
  }

  const handleGradeSubmission = (submissionId) => {
    console.log('Grading submission:', submissionId)
  }

  const handleExportGrades = () => {
    console.log('Exporting grades')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Homework Management</h1>
          <p className="text-dark-300 mt-2">Create, assign, and grade student homework</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary" onClick={handleExportGrades}>
            <Download className="w-4 h-4 mr-2" />
            Export Grades
          </Button>
          <Button onClick={handleCreateAssignment}>
            <Plus className="w-4 h-4 mr-2" />
            Create Assignment
          </Button>
        </div>
      </div>

      {/* Homework Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <ClipboardList className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Assignments</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.totalAssignments}</p>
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
              <p className="text-2xl font-bold text-white">{homeworkStats.pendingSubmission}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Graded</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.graded}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <AlertTriangle className="w-6 h-6 text-red-400" />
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
              <Users className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Average Score</p>
              <p className="text-2xl font-bold text-white">{homeworkStats.averageScore}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* View Toggle and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'assignments' ? 'primary' : 'ghost'}
              onClick={() => setViewMode('assignments')}
              size="sm"
            >
              Assignments
            </Button>
            <Button
              variant={viewMode === 'submissions' ? 'primary' : 'ghost'}
              onClick={() => setViewMode('submissions')}
              size="sm"
            >
              Submissions
            </Button>
          </div>
          
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="math-10a">Mathematics 10A</option>
            <option value="math-10b">Mathematics 10B</option>
            <option value="math-11a">Mathematics 11A</option>
            <option value="math-11b">Mathematics 11B</option>
          </select>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule
          </Button>
        </div>
      </div>

      {/* Main Content */}
      {viewMode === 'assignments' ? (
        <div className="space-y-6">
          {/* Assignment Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Active Assignments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignments.map((assignment) => (
                    <div key={assignment.id} className="p-4 rounded-xl bg-dark-800/30 border border-white/5 hover:border-white/20 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-white font-medium mb-2">{assignment.title}</h3>
                          <div className="flex items-center space-x-4 text-sm text-dark-400">
                            <span>{assignment.subject}</span>
                            <span>•</span>
                            <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                            <span>•</span>
                            <span>{assignment.submissions}/{assignment.totalStudents} submitted</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Badge variant={
                            assignment.status === 'active' ? 'success' :
                            assignment.status === 'overdue' ? 'danger' : 'default'
                          }>
                            {assignment.status}
                          </Badge>
                          <div className="flex items-center space-x-1">
                            <Button size="sm" variant="ghost">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="ghost">
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="w-full bg-dark-700 rounded-full h-2">
                          <div
                            className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500"
                            style={{ width: `${(assignment.submissions / assignment.totalStudents) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 rounded-lg bg-dark-800/50">
                  <h3 className="text-2xl font-bold text-white">85%</h3>
                  <p className="text-sm text-dark-400">Completion Rate</p>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-dark-800/50">
                  <h3 className="text-2xl font-bold text-white">2.3</h3>
                  <p className="text-sm text-dark-400">Avg Days to Submit</p>
                </div>
                
                <div className="text-center p-4 rounded-lg bg-dark-800/50">
                  <h3 className="text-2xl font-bold text-white">92%</h3>
                  <p className="text-sm text-dark-400">On-time Submissions</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Assignments Table */}
          <Card>
            <CardHeader>
              <CardTitle>All Assignments</CardTitle>
            </CardHeader>
            <CardContent>
              <Table
                data={assignments}
                columns={tableColumns}
                searchable={true}
                sortable={true}
                emptyMessage="No assignments found"
              />
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Submissions View */
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Student Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              <Table
                data={filteredSubmissions}
                columns={tableColumns}
                searchable={true}
                sortable={true}
                emptyMessage="No submissions found"
              />
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default HomeworkView