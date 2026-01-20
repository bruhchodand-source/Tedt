import { useState } from 'react'
import { FileText, Clock, CheckCircle, AlertTriangle, Plus, Edit, Download, TrendingUp } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const ExamsView = () => {
  const [selectedClass, setSelectedClass] = useState('math-10a')
  const [viewMode, setViewMode] = useState('exams')
  
  // Mock exam data
  const examStats = {
    totalExams: 8,
    upcoming: 2,
    completed: 6,
    averageScore: 78.5,
    highestScore: 95,
    lowestScore: 45
  }

  const exams = [
    { 
      id: 1, 
      title: 'Mid-Term Mathematics', 
      class: 'Math 10A', 
      subject: 'Mathematics', 
      examDate: '2024-01-25', 
      duration: '2 hours', 
      status: 'upcoming', 
      maxScore: 100,
      type: 'written'
    },
    { 
      id: 2, 
      title: 'Final Examination', 
      class: 'Math 11A', 
      subject: 'Mathematics', 
      examDate: '2024-01-28', 
      duration: '3 hours', 
      status: 'upcoming', 
      maxScore: 100,
      type: 'written'
    },
    { 
      id: 3, 
      title: 'Quiz #5 - Algebra', 
      class: 'Math 10A', 
      subject: 'Mathematics', 
      examDate: '2024-01-15', 
      duration: '45 min', 
      status: 'completed', 
      maxScore: 50,
      type: 'quiz',
      average: 42.5,
      averagePercent: 85
    },
    { 
      id: 4, 
      title: 'Unit Test - Geometry', 
      class: 'Math 10A', 
      subject: 'Mathematics', 
      examDate: '2024-01-10', 
      duration: '1 hour', 
      status: 'completed', 
      maxScore: 100,
      type: 'test',
      average: 73.2,
      averagePercent: 73.2
    },
    { 
      id: 5, 
      title: 'Assessment #2', 
      class: 'Math 11A', 
      subject: 'Mathematics', 
      examDate: '2024-01-08', 
      duration: '1.5 hours', 
      status: 'completed', 
      maxScore: 75,
      type: 'assessment',
      average: 58.5,
      averagePercent: 78
    }
  ]

  const examResults = [
    { 
      id: 1, 
      studentId: 'STU001',
      studentName: 'Emma Johnson', 
      exam: 'Mid-Term Mathematics',
      class: 'Math 10A', 
      score: 92, 
      maxScore: 100,
      percentage: 92,
      grade: 'A',
      submittedDate: '2024-01-25',
      status: 'graded'
    },
    { 
      id: 2, 
      studentId: 'STU002',
      studentName: 'Liam Smith', 
      exam: 'Mid-Term Mathematics',
      class: 'Math 10A', 
      score: 85, 
      maxScore: 100,
      percentage: 85,
      grade: 'B+',
      submittedDate: '2024-01-25',
      status: 'graded'
    },
    { 
      id: 3, 
      studentId: 'STU003',
      studentName: 'Olivia Brown', 
      exam: 'Mid-Term Mathematics',
      class: 'Math 10A', 
      score: 78, 
      maxScore: 100,
      percentage: 78,
      grade: 'B',
      submittedDate: '2024-01-25',
      status: 'graded'
    },
    { 
      id: 4, 
      studentId: 'STU004',
      studentName: 'Noah Davis', 
      exam: 'Mid-Term Mathematics',
      class: 'Math 10A', 
      score: 65, 
      maxScore: 100,
      percentage: 65,
      grade: 'C+',
      submittedDate: '2024-01-25',
      status: 'graded'
    },
    { 
      id: 5, 
      studentId: 'STU005',
      studentName: 'Ava Wilson', 
      exam: 'Mid-Term Mathematics',
      class: 'Math 10A', 
      score: 88, 
      maxScore: 100,
      percentage: 88,
      grade: 'A-',
      submittedDate: '2024-01-25',
      status: 'graded'
    }
  ]

  const classes = [
    { id: 'math-10a', name: 'Mathematics 10A' },
    { id: 'math-11a', name: 'Mathematics 11A' },
    { id: 'math-12a', name: 'Mathematics 12A' }
  ]

  const examColumns = [
    { 
      key: 'title', 
      label: 'Exam Title',
      sortable: true,
      render: (row) => (
        <div className="space-y-1">
          <div className="font-semibold text-white">{row.title}</div>
          <div className="text-xs text-gray-400">{row.type}</div>
        </div>
      )
    },
    { 
      key: 'class', 
      label: 'Class',
      sortable: true
    },
    { 
      key: 'examDate', 
      label: 'Date',
      sortable: true,
      render: (row) => new Date(row.examDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    },
    { 
      key: 'duration', 
      label: 'Duration',
      sortable: true
    },
    { 
      key: 'maxScore', 
      label: 'Max Score',
      sortable: true,
      render: (row) => `${row.maxScore} pts`
    },
    { 
      key: 'average', 
      label: 'Average',
      render: (row) => row.status === 'completed' 
        ? <div className="space-y-1">
            <div className="font-semibold text-white">{row.average}</div>
            <div className="text-xs text-gray-400">{row.averagePercent}%</div>
          </div>
        : <span className="text-gray-400">-</span>
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row) => {
        const statusConfig = {
          upcoming: { variant: 'info', label: 'Upcoming' },
          completed: { variant: 'success', label: 'Completed' },
          cancelled: { variant: 'danger', label: 'Cancelled' }
        }
        const config = statusConfig[row.status] || { variant: 'default', label: row.status }
        return <Badge variant={config.variant}>{config.label}</Badge>
      }
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="flex gap-2">
          <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            <Edit size={16} className="text-blue-400" />
          </button>
          <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            <Download size={16} className="text-green-400" />
          </button>
        </div>
      )
    }
  ]

  const resultsColumns = [
    { 
      key: 'studentName', 
      label: 'Student',
      sortable: true
    },
    { 
      key: 'exam', 
      label: 'Exam',
      sortable: true
    },
    { 
      key: 'class', 
      label: 'Class',
      sortable: true
    },
    { 
      key: 'score', 
      label: 'Score',
      sortable: true,
      render: (row) => (
        <div className="space-y-1">
          <div className="font-semibold text-white">{row.score}/{row.maxScore}</div>
          <div className={`text-xs font-medium ${
            row.percentage >= 90 ? 'text-green-400' :
            row.percentage >= 70 ? 'text-blue-400' :
            row.percentage >= 50 ? 'text-yellow-400' :
            'text-red-400'
          }`}>{row.percentage}%</div>
        </div>
      )
    },
    { 
      key: 'grade', 
      label: 'Grade',
      sortable: true,
      render: (row) => (
        <Badge variant={
          row.grade.startsWith('A') ? 'success' :
          row.grade.startsWith('B') ? 'info' :
          row.grade.startsWith('C') ? 'warning' : 'danger'
        }>{row.grade}</Badge>
      )
    },
    { 
      key: 'submittedDate', 
      label: 'Date',
      sortable: true,
      render: (row) => new Date(row.submittedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'graded' ? 'success' : 'default'}>{row.status}</Badge>
      )
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
          <Edit size={16} className="text-blue-400" />
        </button>
      )
    }
  ]

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return 'text-green-400'
    if (percentage >= 70) return 'text-blue-400'
    if (percentage >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient bg-gradient-to-r from-blue-400 to-purple-400">
            Exams Management
          </h1>
          <p className="text-gray-400 mt-1">Create, manage, and grade exams and assessments</p>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="glass-card px-4 py-2 rounded-xl border border-white/10 text-white bg-white/5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {classes.map(cls => (
              <option key={cls.id} value={cls.id}>{cls.name}</option>
            ))}
          </select>
          <Button 
            variant="primary"
            className="gap-2"
            onClick={() => console.log('Create exam')}
          >
            <Plus size={20} />
            Create Exam
          </Button>
        </div>
      </div>

      {/* View Mode Tabs */}
      <div className="glass-card rounded-xl p-1.5 inline-flex gap-1.5">
        <button
          onClick={() => setViewMode('exams')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
            viewMode === 'exams' 
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Exams
        </button>
        <button
          onClick={() => setViewMode('results')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-all ${
            viewMode === 'results' 
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
              : 'text-gray-400 hover:text-white hover:bg-white/5'
          }`}
        >
          Results
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Total Exams</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {examStats.totalExams}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <FileText size={16} />
              All time
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">
              {examStats.upcoming}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <Clock size={16} />
              Scheduled
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400 group-hover:text-green-300 transition-colors">
              {examStats.completed}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <CheckCircle size={16} />
              Graded
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Average Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${getGradeColor(examStats.averageScore)} group-hover:scale-105 transition-all`}>
              {examStats.averageScore}%
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <TrendingUp size={16} />
              Class average
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Highest Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400 group-hover:text-green-300 transition-colors">
              {examStats.highestScore}%
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <TrendingUp size={16} />
              Top performer
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Lowest Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-400 group-hover:text-red-300 transition-colors">
              {examStats.lowestScore}%
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <AlertTriangle size={16} />
              Needs attention
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      {viewMode === 'exams' && (
        <Card className="glass-card border border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold text-white">Exams List</CardTitle>
            <div className="flex gap-2">
              <Button variant="glass" size="sm">
                <Download size={16} className="mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table 
              columns={examColumns} 
              data={exams} 
              searchable={true}
              sortable={true}
              pagination={true}
              pageSize={10}
            />
          </CardContent>
        </Card>
      )}

      {viewMode === 'results' && (
        <Card className="glass-card border border-white/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold text-white">Exam Results</CardTitle>
            <div className="flex gap-2">
              <Button variant="glass" size="sm">
                <Download size={16} className="mr-2" />
                Export Results
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table 
              columns={resultsColumns} 
              data={examResults} 
              searchable={true}
              sortable={true}
              pagination={true}
              pageSize={10}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default ExamsView
