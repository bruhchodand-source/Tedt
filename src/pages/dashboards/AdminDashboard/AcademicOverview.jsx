import React, { useState } from 'react'
import { TrendingUp, Users, GraduationCap, BookOpen, Calendar, BarChart3, Award, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const AcademicOverview = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current-semester')
  
  // Mock academic data
  const academicStats = {
    totalStudents: 1250,
    totalTeachers: 65,
    totalClasses: 48,
    averageAttendance: 94.5,
    totalSubjects: 24,
    passRate: 87.3,
    totalAssignments: 156,
    completedAssignments: 142
  }

  const gradeDistribution = [
    { grade: 'A+', count: 125, percentage: 10.0 },
    { grade: 'A', count: 187, percentage: 15.0 },
    { grade: 'B+', count: 250, percentage: 20.0 },
    { grade: 'B', count: 312, percentage: 25.0 },
    { grade: 'C+', count: 250, percentage: 20.0 },
    { grade: 'C', count: 126, percentage: 10.0 }
  ]

  const subjectPerformance = [
    { name: 'Mathematics', average: 85.2, students: 125, status: 'good' },
    { name: 'Science', average: 88.7, students: 125, status: 'excellent' },
    { name: 'English', average: 82.1, students: 125, status: 'good' },
    { name: 'History', average: 79.8, students: 125, status: 'average' },
    { name: 'Geography', average: 84.5, students: 125, status: 'good' },
    { name: 'Physics', average: 87.3, students: 125, status: 'excellent' }
  ]

  const upcomingEvents = [
    { id: 1, title: 'Mid-term Examinations', date: '2024-02-15', type: 'exam', status: 'scheduled' },
    { id: 2, title: 'Parent-Teacher Meeting', date: '2024-02-20', type: 'meeting', status: 'upcoming' },
    { id: 3, title: 'Sports Day', date: '2024-02-25', type: 'event', status: 'upcoming' },
    { id: 4, title: 'Project Submission', date: '2024-02-28', type: 'deadline', status: 'pending' },
  ]

  const recentAnnouncements = [
    { id: 1, title: 'New Curriculum Guidelines', author: 'Principal', date: '2024-01-18', priority: 'high' },
    { id: 2, title: 'Library Hours Extended', author: 'Admin Office', date: '2024-01-17', priority: 'medium' },
    { id: 3, title: 'Exam Schedule Released', author: 'Exam Cell', date: '2024-01-16', priority: 'high' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent': return 'text-green-400'
      case 'good': return 'text-blue-400'
      case 'average': return 'text-yellow-400'
      case 'poor': return 'text-red-400'
      default: return 'text-dark-400'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'medium': return 'warning'
      case 'low': return 'info'
      default: return 'default'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Academic Overview</h1>
          <p className="text-dark-300 mt-2">Monitor academic performance and institutional metrics</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="current-semester">Current Semester</option>
            <option value="previous-semester">Previous Semester</option>
            <option value="current-year">Current Year</option>
            <option value="previous-year">Previous Year</option>
          </select>
          <Button>
            <BarChart3 className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Key Academic Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Users className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Students</p>
              <p className="text-2xl font-bold text-white">{academicStats.totalStudents}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <GraduationCap className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Teachers</p>
              <p className="text-2xl font-bold text-white">{academicStats.totalTeachers}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <BookOpen className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Classes</p>
              <p className="text-2xl font-bold text-white">{academicStats.totalClasses}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pass Rate</p>
              <p className="text-2xl font-bold text-white">{academicStats.passRate}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grade Distribution and Subject Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-primary-400" />
              Grade Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gradeDistribution.map((grade) => (
                <div key={grade.grade} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{grade.grade}</span>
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

        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary-400" />
              Subject Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectPerformance.map((subject) => (
                <div key={subject.name} className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{subject.name}</h4>
                      <span className={`text-sm ${getStatusColor(subject.status)}`}>
                        {subject.average}%
                      </span>
                    </div>
                    <div className="w-full bg-dark-700 rounded-full h-2 mb-1">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          subject.status === 'excellent' ? 'bg-green-500' :
                          subject.status === 'good' ? 'bg-blue-500' :
                          subject.status === 'average' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${subject.average}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-dark-400">{subject.students} students enrolled</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Events and Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-400" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center space-x-4 p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className={`w-3 h-3 rounded-full ${
                    event.status === 'scheduled' ? 'bg-blue-500' :
                    event.status === 'upcoming' ? 'bg-green-500' :
                    event.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}></div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{event.title}</h4>
                    <p className="text-sm text-dark-400">{new Date(event.date).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={
                    event.type === 'exam' ? 'warning' :
                    event.type === 'meeting' ? 'info' :
                    event.type === 'event' ? 'success' : 'default'
                  }>
                    {event.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Announcements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-primary-400" />
              Recent Announcements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAnnouncements.map((announcement) => (
                <div key={announcement.id} className="p-4 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-white font-medium">{announcement.title}</h4>
                    <Badge variant={getPriorityColor(announcement.priority)} size="sm">
                      {announcement.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-dark-400">
                    <span>By {announcement.author}</span>
                    <span>•</span>
                    <span>{new Date(announcement.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Academic Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{academicStats.averageAttendance}%</h3>
              <p className="text-sm text-dark-400">Average Attendance</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{academicStats.totalSubjects}</h3>
              <p className="text-sm text-dark-400">Total Subjects</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{academicStats.passRate}%</h3>
              <p className="text-sm text-dark-400">Overall Pass Rate</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart3 className="w-8 h-8 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">{((academicStats.completedAssignments / academicStats.totalAssignments) * 100).toFixed(1)}%</h3>
              <p className="text-sm text-dark-400">Assignment Completion</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default AcademicOverview