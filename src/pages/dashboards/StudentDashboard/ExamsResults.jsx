import React, { useState } from 'react'
import { Award, TrendingUp, TrendingDown, Calendar, BookOpen, BarChart3, Download, Eye, Target } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'
import { Table } from '@components/common/Table'

const ExamsResults = () => {
  const [selectedTerm, setSelectedTerm] = useState('current')
  const [selectedSubject, setSelectedSubject] = useState('all')
  
  // Mock exam results data
  const examStats = {
    totalExams: 12,
    passed: 10,
    failed: 2,
    averageScore: 84.2,
    grade: 'B+',
    rank: 15,
    totalStudents: 32
  }

  const examResults = [
    {
      id: 1,
      examName: 'Midterm Mathematics',
      subject: 'Mathematics',
      examDate: '2024-01-15',
      totalMarks: 100,
      obtainedMarks: 88,
      grade: 'A',
      percentage: 88.0,
      rank: 8,
      status: 'passed',
      teacher: 'Mrs. Johnson'
    },
    {
      id: 2,
      examName: 'Chemistry Practical',
      subject: 'Science',
      examDate: '2024-01-12',
      totalMarks: 50,
      obtainedMarks: 42,
      grade: 'A',
      percentage: 84.0,
      rank: 12,
      status: 'passed',
      teacher: 'Mr. Wilson'
    },
    {
      id: 3,
      examName: 'English Literature Essay',
      subject: 'English',
      examDate: '2024-01-10',
      totalMarks: 100,
      obtainedMarks: 76,
      grade: 'B+',
      percentage: 76.0,
      rank: 18,
      status: 'passed',
      teacher: 'Ms. Davis'
    },
    {
      id: 4,
      examName: 'World History Quiz',
      subject: 'History',
      examDate: '2024-01-08',
      totalMarks: 50,
      obtainedMarks: 38,
      grade: 'B',
      percentage: 76.0,
      rank: 14,
      status: 'passed',
      teacher: 'Mr. Brown'
    },
    {
      id: 5,
      examName: 'Physics Lab Test',
      subject: 'Science',
      examDate: '2024-01-05',
      totalMarks: 75,
      obtainedMarks: 45,
      grade: 'C+',
      percentage: 60.0,
      rank: 25,
      status: 'passed',
      teacher: 'Mr. Taylor'
    },
    {
      id: 6,
      examName: 'Algebra Final',
      subject: 'Mathematics',
      examDate: '2024-01-02',
      totalMarks: 100,
      obtainedMarks: 65,
      grade: 'C+',
      percentage: 65.0,
      rank: 22,
      status: 'passed',
      teacher: 'Mrs. Johnson'
    }
  ]

  const subjectWisePerformance = [
    { subject: 'Mathematics', average: 76.5, trend: 'up', grade: 'B+' },
    { subject: 'Science', average: 84.0, trend: 'stable', grade: 'A' },
    { subject: 'English', average: 76.0, trend: 'down', grade: 'B+' },
    { subject: 'History', average: 76.0, trend: 'up', grade: 'B+' },
    { subject: 'Physics', average: 60.0, trend: 'stable', grade: 'C+' }
  ]

  const upcomingExams = [
    { id: 1, examName: 'Biology Theory', subject: 'Science', examDate: '2024-01-28', time: '10:00 AM', room: 'Lab 203' },
    { id: 2, examName: 'Geography Project', subject: 'History', examDate: '2024-01-30', time: '02:00 PM', room: 'Room 104' },
    { id: 3, examName: 'English Grammar', subject: 'English', examDate: '2024-02-02', time: '09:00 AM', room: 'Room 102' }
  ]

  const filteredResults = examResults.filter(result => {
    const matchesSubject = selectedSubject === 'all' || result.subject === selectedSubject
    return matchesSubject
  })

  const tableColumns = [
    { key: 'examName', label: 'Exam', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'examDate', label: 'Date', sortable: true, render: (value) => (
      new Date(value).toLocaleDateString()
    )},
    { key: 'obtainedMarks', label: 'Score', sortable: true, render: (value, row) => (
      <div className="flex items-center space-x-2">
        <span className="text-white font-medium">{value}/{row.totalMarks}</span>
        <span className="text-dark-400">({row.percentage}%)</span>
      </div>
    )},
    { key: 'grade', label: 'Grade', sortable: true, render: (value) => (
      <Badge variant={
        value.startsWith('A') ? 'success' :
        value.startsWith('B') ? 'info' :
        value.startsWith('C') ? 'warning' : 'danger'
      }>
        {value}
      </Badge>
    )},
    { key: 'rank', label: 'Rank', sortable: true, render: (value) => (
      <span className="text-white">#{value}</span>
    )},
    { key: 'status', label: 'Status', sortable: true, render: (value) => (
      <Badge variant={value === 'passed' ? 'success' : 'danger'}>{value}</Badge>
    )},
  ]

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />
      case 'stable': return <BarChart3 className="w-4 h-4 text-blue-400" />
      default: return <BarChart3 className="w-4 h-4 text-gray-400" />
    }
  }

  const getPerformanceColor = (percentage) => {
    if (percentage >= 90) return 'text-green-400'
    if (percentage >= 80) return 'text-blue-400'
    if (percentage >= 70) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Exam Results</h1>
          <p className="text-dark-300 mt-2">View your academic performance and exam scores</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="secondary">
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
          <Button>
            <Eye className="w-4 h-4 mr-2" />
            View Detailed Report
          </Button>
        </div>
      </div>

      {/* Performance Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Award className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Overall Grade</p>
              <p className="text-2xl font-bold text-white">{examStats.grade}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <BarChart3 className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Average Score</p>
              <p className="text-2xl font-bold text-white">{examStats.averageScore}%</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Target className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Class Rank</p>
              <p className="text-2xl font-bold text-white">#{examStats.rank}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <BookOpen className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Exams</p>
              <p className="text-2xl font-bold text-white">{examStats.totalExams}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Award className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Passed</p>
              <p className="text-2xl font-bold text-white">{examStats.passed}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <TrendingDown className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Failed</p>
              <p className="text-2xl font-bold text-white">{examStats.failed}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center space-x-4">
        <select
          value={selectedTerm}
          onChange={(e) => setSelectedTerm(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="current">Current Term</option>
          <option value="previous">Previous Term</option>
          <option value="current-year">Current Year</option>
        </select>
        
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="all">All Subjects</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
          <option value="History">History</option>
          <option value="Physics">Physics</option>
        </select>
      </div>

      {/* Subject Performance and Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subject Performance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary-400" />
              Subject-wise Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectWisePerformance.map((subject) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-white font-medium">{subject.subject}</h4>
                      {getTrendIcon(subject.trend)}
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`font-bold ${getPerformanceColor(subject.average)}`}>
                        {subject.average}%
                      </span>
                      <Badge variant={
                        subject.grade.startsWith('A') ? 'success' :
                        subject.grade.startsWith('B') ? 'info' :
                        subject.grade.startsWith('C') ? 'warning' : 'danger'
                      }>
                        {subject.grade}
                      </Badge>
                    </div>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        subject.average >= 90 ? 'bg-green-500' :
                        subject.average >= 80 ? 'bg-blue-500' :
                        subject.average >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${subject.average}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Exams */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-400" />
              Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="p-4 rounded-xl bg-dark-800/30 border border-white/5">
                  <h4 className="text-white font-medium mb-2">{exam.examName}</h4>
                  <div className="space-y-1 text-sm text-dark-400">
                    <p>{exam.subject}</p>
                    <p>{new Date(exam.examDate).toLocaleDateString()}</p>
                    <p>{exam.time}</p>
                    <p>{exam.room}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Exam Results Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2 text-primary-400" />
            Exam Results History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table
            data={filteredResults}
            columns={tableColumns}
            searchable={true}
            sortable={true}
            emptyMessage="No exam results found"
          />
        </CardContent>
      </Card>

      {/* Performance Insights */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Performance Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Strengths</h3>
              <p className="text-sm text-dark-400 mt-2">Science and Mathematics</p>
              <p className="text-xs text-green-400">Consistently scoring above 85%</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-8 h-8 text-yellow-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Areas for Improvement</h3>
              <p className="text-sm text-dark-400 mt-2">Physics and Advanced Math</p>
              <p className="text-xs text-yellow-400">Focus on problem-solving techniques</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Target Grade</h3>
              <p className="text-sm text-dark-400 mt-2">A- Overall</p>
              <p className="text-xs text-blue-400">Improve by 5% across all subjects</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ExamsResults