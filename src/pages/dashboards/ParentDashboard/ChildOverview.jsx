import React, { useState } from 'react'
import { User, TrendingUp, TrendingDown, BookOpen, Award, Clock, Phone, Mail } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const ChildOverview = () => {
  const [selectedChild, setSelectedChild] = useState('john-doe')
  
  // Mock parent data
  const children = [
    {
      id: 'john-doe',
      name: 'John Doe',
      grade: '10th Grade',
      section: 'A',
      age: 16,
      profileImage: null,
      studentId: 'STD001',
      enrollmentDate: '2023-09-01',
      emergencyContact: '+1234567890'
    },
    {
      id: 'jane-doe',
      name: 'Jane Doe',
      grade: '8th Grade',
      section: 'B',
      age: 14,
      profileImage: null,
      studentId: 'STD002',
      enrollmentDate: '2023-09-01',
      emergencyContact: '+1234567890'
    }
  ]

  const childStats = {
    averageAttendance: 94.5,
    currentGrade: 'B+',
    homeworkCompletion: 87.5,
    overallPerformance: 'Excellent',
    rank: 12,
    totalStudents: 32,
    lastUpdated: '2024-01-20'
  }

  const recentPerformance = [
    { subject: 'Mathematics', grade: 'A', score: 92, trend: 'up' },
    { subject: 'Science', grade: 'B+', score: 88, trend: 'stable' },
    { subject: 'English', grade: 'A-', score: 89, trend: 'up' },
    { subject: 'History', grade: 'B', score: 85, trend: 'down' },
    { subject: 'Physics', grade: 'B+', score: 87, trend: 'stable' }
  ]

  const upcomingEvents = [
    { id: 1, title: 'Parent-Teacher Meeting', date: '2024-01-25', time: '2:00 PM', type: 'meeting' },
    { id: 2, title: 'Science Fair', date: '2024-01-28', time: '10:00 AM', type: 'event' },
    { id: 3, title: 'Math Competition', date: '2024-02-02', time: '9:00 AM', type: 'competition' },
  ]

  const achievements = [
    { id: 1, title: 'Math Olympiad Winner', date: '2024-01-15', category: 'Academic' },
    { id: 2, title: 'Perfect Attendance', date: '2024-01-10', category: 'Behavior' },
    { id: 3, title: 'Science Project Excellence', date: '2024-01-05', category: 'Project' },
  ]

  const selectedChildData = children.find(child => child.id === selectedChild)

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />
      case 'stable': return <Clock className="w-4 h-4 text-blue-400" />
      default: return <Clock className="w-4 h-4 text-gray-400" />
    }
  }

  const getGradeColor = (grade) => {
    if (grade.startsWith('A')) return 'text-green-400'
    if (grade.startsWith('B')) return 'text-blue-400'
    if (grade.startsWith('C')) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Child Overview</h1>
          <p className="text-dark-300 mt-2">Monitor your child's academic progress and activities</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {children.map(child => (
              <option key={child.id} value={child.id}>{child.name}</option>
            ))}
          </select>
          <Button>
            <Phone className="w-4 h-4 mr-2" />
            Contact Teacher
          </Button>
        </div>
      </div>

      {/* Child Profile Card */}
      <Card variant="elevated">
        <CardContent className="p-6">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-2xl">
                {selectedChildData?.name?.charAt(0) || 'C'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">{selectedChildData?.name}</h2>
              <div className="flex items-center space-x-4 mt-2 text-dark-300">
                <span>{selectedChildData?.grade} - Section {selectedChildData?.section}</span>
                <span>•</span>
                <span>Age {selectedChildData?.age}</span>
                <span>•</span>
                <span>Student ID: {selectedChildData?.studentId}</span>
              </div>
              <div className="flex items-center space-x-4 mt-2 text-sm text-dark-400">
                <span>Enrolled: {new Date(selectedChildData?.enrollmentDate).toLocaleDateString()}</span>
                <span>•</span>
                <span>Emergency: {selectedChildData?.emergencyContact}</span>
              </div>
            </div>
            <div className="text-right">
              <Badge variant="success" className="text-lg px-4 py-2">
                {childStats.overallPerformance}
              </Badge>
              <p className="text-sm text-dark-400 mt-2">
                Rank: #{childStats.rank} of {childStats.totalStudents}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <User className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Attendance</p>
              <p className="text-2xl font-bold text-white">{childStats.averageAttendance}%</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Award className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Current Grade</p>
              <p className="text-2xl font-bold text-white">{childStats.currentGrade}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <BookOpen className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Homework</p>
              <p className="text-2xl font-bold text-white">{childStats.homeworkCompletion}%</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Overall Rank</p>
              <p className="text-2xl font-bold text-white">#{childStats.rank}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subject Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Subject Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPerformance.map((subject) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-white font-medium">{subject.subject}</h4>
                      {getTrendIcon(subject.trend)}
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`font-bold ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </span>
                      <span className="text-dark-400">{subject.score}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        subject.score >= 90 ? 'bg-green-500' :
                        subject.score >= 80 ? 'bg-blue-500' :
                        subject.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${subject.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="flex items-center space-x-4 p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className={`w-3 h-3 rounded-full ${
                    event.type === 'meeting' ? 'bg-blue-500' :
                    event.type === 'event' ? 'bg-green-500' :
                    event.type === 'competition' ? 'bg-purple-500' : 'bg-gray-500'
                  }`}></div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{event.title}</h4>
                    <p className="text-sm text-dark-400">{event.date} at {event.time}</p>
                  </div>
                  <Badge variant={
                    event.type === 'meeting' ? 'info' :
                    event.type === 'event' ? 'success' :
                    event.type === 'competition' ? 'warning' : 'default'
                  } size="sm">
                    {event.type}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2 text-primary-400" />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-medium">{achievement.title}</h4>
                    <p className="text-sm text-dark-400">{achievement.category}</p>
                    <p className="text-xs text-dark-500">{new Date(achievement.date).toLocaleDateString()}</p>
                  </div>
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
          <CardContent className="space-y-4">
            <Button variant="ghost" className="w-full justify-start h-auto p-4">
              <div className="text-center">
                <Mail className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Message Teacher</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="w-full justify-start h-auto p-4">
              <div className="text-center">
                <Phone className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-sm font-medium">Schedule Meeting</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="w-full justify-start h-auto p-4">
              <div className="text-center">
                <BookOpen className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-sm font-medium">View Homework</p>
              </div>
            </Button>
            
            <Button variant="ghost" className="w-full justify-start h-auto p-4">
              <div className="text-center">
                <Award className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-sm font-medium">View Report Card</p>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Excellent</h3>
              <p className="text-sm text-dark-400">Overall Performance</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">Top 20%</h3>
              <p className="text-sm text-dark-400">Class Ranking</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <User className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">{childStats.averageAttendance}%</h3>
              <p className="text-sm text-dark-400">Attendance Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ChildOverview