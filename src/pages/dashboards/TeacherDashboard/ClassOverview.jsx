import React, { useState } from 'react'
import { BookOpen, Users, Calendar, Clock, CheckCircle, AlertTriangle, BarChart3, BookMarked } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const ClassOverview = () => {
  const [selectedClass, setSelectedClass] = useState('math-10a')
  
  // Mock teacher data
  const teacherStats = {
    totalClasses: 6,
    totalStudents: 180,
    todayClasses: 4,
    completedClasses: 2,
    upcomingClasses: 2,
    attendanceRate: 94.5
  }

  const classes = [
    { 
      id: 'math-10a', 
      name: 'Mathematics 10A', 
      students: 32, 
      grade: '10th Grade', 
      time: '09:00 AM', 
      room: 'Room 101', 
      status: 'ongoing',
      nextClass: 'Physics 10A'
    },
    { 
      id: 'math-10b', 
      name: 'Mathematics 10B', 
      students: 28, 
      grade: '10th Grade', 
      time: '11:00 AM', 
      room: 'Room 102', 
      status: 'upcoming',
      nextClass: 'Biology 10B'
    },
    { 
      id: 'math-11a', 
      name: 'Mathematics 11A', 
      students: 30, 
      grade: '11th Grade', 
      time: '02:00 PM', 
      room: 'Room 201', 
      status: 'completed',
      nextClass: 'Chemistry 11A'
    },
    { 
      id: 'math-11b', 
      name: 'Mathematics 11B', 
      students: 25, 
      grade: '11th Grade', 
      time: '04:00 PM', 
      room: 'Room 202', 
      status: 'upcoming',
      nextClass: 'Advanced Math 11B'
    }
  ]

  const recentActivities = [
    { id: 1, type: 'assignment_submitted', message: '25 students submitted homework', time: '30 minutes ago', class: 'Math 10A' },
    { id: 2, type: 'attendance_marked', message: 'Attendance marked for Math 11A', time: '2 hours ago', class: 'Math 11A' },
    { id: 3, type: 'quiz_created', message: 'Quiz created for Math 10B', time: '4 hours ago', class: 'Math 10B' },
    { id: 4, type: 'grade_entered', message: 'Grades entered for previous test', time: '1 day ago', class: 'Math 11A' },
  ]

  const upcomingTasks = [
    { id: 1, task: 'Prepare lesson plan for Algebra', dueDate: '2024-01-21', priority: 'high', class: 'Math 10A' },
    { id: 2, task: 'Grade homework submissions', dueDate: '2024-01-22', priority: 'medium', class: 'Math 10B' },
    { id: 3, task: 'Parent-teacher meeting', dueDate: '2024-01-25', priority: 'medium', class: 'Math 11A' },
    { id: 4, task: 'Create exam questions', dueDate: '2024-01-26', priority: 'high', class: 'Math 11B' },
  ]

  const studentPerformance = [
    { subject: 'Algebra', averageScore: 85, className: 'Math 10A', trends: 'up' },
    { subject: 'Geometry', averageScore: 78, className: 'Math 10A', trends: 'stable' },
    { subject: 'Calculus', averageScore: 82, className: 'Math 11A', trends: 'up' },
    { subject: 'Statistics', averageScore: 76, className: 'Math 11B', trends: 'down' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'ongoing': return 'success'
      case 'upcoming': return 'info'
      case 'completed': return 'default'
      default: return 'default'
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

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return '↗'
      case 'down': return '↘'
      case 'stable': return '→'
      default: return '→'
    }
  }

  const selectedClassData = classes.find(c => c.id === selectedClass)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Class Overview</h1>
          <p className="text-dark-300 mt-2">Manage your classes and track student progress</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {classes.map(cls => (
              <option key={cls.id} value={cls.id}>{cls.name}</option>
            ))}
          </select>
          <Button>
            <BookOpen className="w-4 h-4 mr-2" />
            View Schedule
          </Button>
        </div>
      </div>

      {/* Teacher Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <BookOpen className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Classes</p>
              <p className="text-2xl font-bold text-white">{teacherStats.totalClasses}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <Users className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Students</p>
              <p className="text-2xl font-bold text-white">{teacherStats.totalStudents}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Calendar className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Today's Classes</p>
              <p className="text-2xl font-bold text-white">{teacherStats.todayClasses}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-cyan-500/20">
              <CheckCircle className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Attendance Rate</p>
              <p className="text-2xl font-bold text-white">{teacherStats.attendanceRate}%</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Selected Class Details */}
      {selectedClassData && (
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center">
                <BookMarked className="w-5 h-5 mr-2 text-primary-400" />
                {selectedClassData.name} Details
              </CardTitle>
              <Badge variant={getStatusColor(selectedClassData.status)}>
                {selectedClassData.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedClassData.students}</h3>
                <p className="text-sm text-dark-400">Students</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedClassData.time}</h3>
                <p className="text-sm text-dark-400">Time</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedClassData.grade}</h3>
                <p className="text-sm text-dark-400">Grade</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedClassData.room}</h3>
                <p className="text-sm text-dark-400">Room</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-primary-400" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {classes.map((cls) => (
                <div 
                  key={cls.id} 
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    selectedClass === cls.id 
                      ? 'border-primary-500 bg-primary-500/10' 
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  onClick={() => setSelectedClass(cls.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-medium">{cls.name}</h3>
                      <p className="text-sm text-dark-400">
                        {cls.students} students • {cls.time} • {cls.room}
                      </p>
                    </div>
                    <Badge variant={getStatusColor(cls.status)} size="sm">
                      {cls.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Student Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary-400" />
              Class Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {studentPerformance.map((performance) => (
                <div key={performance.subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-medium">{performance.subject}</h4>
                      <p className="text-sm text-dark-400">{performance.className}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-white font-bold">{performance.averageScore}%</span>
                      <span className={`text-sm ${
                        performance.trends === 'up' ? 'text-green-400' :
                        performance.trends === 'down' ? 'text-red-400' : 'text-dark-400'
                      }`}>
                        {getTrendIcon(performance.trends)}
                      </span>
                    </div>
                  </div>
                  <div className="w-full bg-dark-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        performance.averageScore >= 85 ? 'bg-green-500' :
                        performance.averageScore >= 75 ? 'bg-blue-500' :
                        performance.averageScore >= 65 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${performance.averageScore}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2 text-primary-400" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'assignment_submitted' ? 'bg-green-500' :
                    activity.type === 'attendance_marked' ? 'bg-blue-500' :
                    activity.type === 'quiz_created' ? 'bg-purple-500' : 'bg-yellow-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-white text-sm">{activity.message}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-dark-400">{activity.class}</span>
                      <span className="text-xs text-dark-400">•</span>
                      <span className="text-xs text-dark-400">{activity.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-primary-400" />
              Upcoming Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg bg-dark-800/30 border border-white/5">
                  <div className="flex-1">
                    <p className="text-white text-sm font-medium">{task.task}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="text-xs text-dark-400">{task.class}</span>
                      <span className="text-xs text-dark-400">•</span>
                      <span className="text-xs text-dark-400">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <Badge variant={getPriorityColor(task.priority)} size="sm">
                    {task.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default ClassOverview