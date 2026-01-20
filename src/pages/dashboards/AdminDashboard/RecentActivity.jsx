import React, { useState } from 'react'
import { Activity, Clock, User, FileText, Calendar, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const RecentActivity = () => {
  const [timeFilter, setTimeFilter] = useState('today')
  const [categoryFilter, setCategoryFilter] = useState('all')
  
  // Mock recent activity data
  const activities = [
    { id: 1, type: 'student_enrolled', message: 'New student John Doe enrolled in 10th Grade', user: 'Admin Office', timestamp: '2024-01-20 14:30:00', category: 'admissions', priority: 'medium', icon: User },
    { id: 2, type: 'assignment_submitted', message: 'Mathematics assignment submitted by 25 students', user: 'Mrs. Smith', timestamp: '2024-01-20 14:15:00', category: 'academic', priority: 'low', icon: FileText },
    { id: 3, type: 'fee_payment', message: 'Fee payment of $500 received from Sarah Johnson', user: 'Finance Office', timestamp: '2024-01-20 13:45:00', category: 'finance', priority: 'high', icon: TrendingUp },
    { id: 4, type: 'exam_scheduled', message: 'Science midterm exam scheduled for February 15th', user: 'Exam Cell', timestamp: '2024-01-20 12:30:00', category: 'academic', priority: 'medium', icon: Calendar },
    { id: 5, type: 'teacher_added', message: 'New physics teacher Mr. Wilson joined the staff', user: 'HR Department', timestamp: '2024-01-20 11:20:00', category: 'staff', priority: 'medium', icon: User },
    { id: 6, type: 'event_created', message: 'Annual sports day event created and published', user: 'Event Coordinator', timestamp: '2024-01-20 10:45:00', category: 'events', priority: 'low', icon: Calendar },
    { id: 7, type: 'parent_meeting', message: 'Parent-teacher meeting scheduled for Grade 10A', user: 'Academic Office', timestamp: '2024-01-20 09:30:00', category: 'communication', priority: 'medium', icon: User },
    { id: 8, type: 'system_backup', message: 'Daily database backup completed successfully', user: 'System Admin', timestamp: '2024-01-20 08:00:00', category: 'system', priority: 'low', icon: CheckCircle },
  ]

  const activityStats = {
    totalActivities: 45,
    todayActivities: 8,
    pendingTasks: 12,
    urgentItems: 3,
    categories: {
      admissions: 5,
      academic: 12,
      finance: 8,
      staff: 6,
      events: 4,
      communication: 7,
      system: 3
    }
  }

  const filteredActivities = activities.filter(activity => {
    const matchesCategory = categoryFilter === 'all' || activity.category === categoryFilter
    return matchesCategory
  })

  const getActivityIcon = (type) => {
    const iconMap = {
      student_enrolled: User,
      assignment_submitted: FileText,
      fee_payment: TrendingUp,
      exam_scheduled: Calendar,
      teacher_added: User,
      event_created: Calendar,
      parent_meeting: User,
      system_backup: CheckCircle
    }
    return iconMap[type] || Activity
  }

  const getActivityColor = (type) => {
    const colorMap = {
      student_enrolled: 'text-blue-400',
      assignment_submitted: 'text-green-400',
      fee_payment: 'text-purple-400',
      exam_scheduled: 'text-yellow-400',
      teacher_added: 'text-cyan-400',
      event_created: 'text-pink-400',
      parent_meeting: 'text-indigo-400',
      system_backup: 'text-emerald-400'
    }
    return colorMap[type] || 'text-gray-400'
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'danger'
      case 'medium': return 'warning'
      case 'low': return 'info'
      default: return 'default'
    }
  }

  const getCategoryColor = (category) => {
    const colorMap = {
      admissions: 'bg-blue-500/20 text-blue-400',
      academic: 'bg-green-500/20 text-green-400',
      finance: 'bg-purple-500/20 text-purple-400',
      staff: 'bg-cyan-500/20 text-cyan-400',
      events: 'bg-pink-500/20 text-pink-400',
      communication: 'bg-indigo-500/20 text-indigo-400',
      system: 'bg-emerald-500/20 text-emerald-400'
    }
    return colorMap[category] || 'bg-gray-500/20 text-gray-400'
  }

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffMinutes = Math.floor(diffMs / (1000 * 60))

    if (diffHours >= 24) {
      return date.toLocaleDateString()
    } else if (diffHours >= 1) {
      return `${diffHours}h ago`
    } else if (diffMinutes >= 1) {
      return `${diffMinutes}m ago`
    } else {
      return 'Just now'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gradient">Recent Activity</h1>
          <p className="text-dark-300 mt-2">Monitor recent activities and system events</p>
        </div>
        <div className="flex items-center space-x-4">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-dark-800/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="all">All Categories</option>
            <option value="admissions">Admissions</option>
            <option value="academic">Academic</option>
            <option value="finance">Finance</option>
            <option value="staff">Staff</option>
            <option value="events">Events</option>
            <option value="communication">Communication</option>
            <option value="system">System</option>
          </select>
          <Button>
            <Activity className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Activity Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-blue-500/20">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Today's Activities</p>
              <p className="text-2xl font-bold text-white">{activityStats.todayActivities}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-green-500/20">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Pending Tasks</p>
              <p className="text-2xl font-bold text-white">{activityStats.pendingTasks}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-red-500/20">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Urgent Items</p>
              <p className="text-2xl font-bold text-white">{activityStats.urgentItems}</p>
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" hover>
          <CardContent className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-purple-500/20">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-dark-400">Total Activities</p>
              <p className="text-2xl font-bold text-white">{activityStats.totalActivities}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-primary-400" />
                Activity Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {filteredActivities.map((activity) => {
                  const IconComponent = getActivityIcon(activity.type)
                  const iconColor = getActivityColor(activity.type)
                  
                  return (
                    <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg bg-dark-800/30 border border-white/5 hover:border-white/20 transition-colors">
                      <div className={`p-2 rounded-full bg-dark-700 ${iconColor}`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="text-white text-sm leading-relaxed">{activity.message}</p>
                            <div className="flex items-center space-x-3 mt-2">
                              <span className="text-xs text-dark-400">by {activity.user}</span>
                              <span className="text-xs text-dark-400">•</span>
                              <span className="text-xs text-dark-400">{formatTimestamp(activity.timestamp)}</span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <Badge variant={getPriorityColor(activity.priority)} size="sm">
                              {activity.priority}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Categories and Quick Actions */}
        <div className="space-y-6">
          {/* Activity Categories */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Categories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(activityStats.categories).map(([category, count]) => (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${getCategoryColor(category).split(' ')[0]}`}></div>
                      <span className="text-white capitalize text-sm">{category}</span>
                    </div>
                    <Badge variant="outline" size="sm">{count}</Badge>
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
            <CardContent className="space-y-3">
              <Button variant="ghost" className="w-full justify-start">
                <User className="w-4 h-4 mr-3" />
                Add New Student
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <FileText className="w-4 h-4 mr-3" />
                Create Announcement
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <Calendar className="w-4 h-4 mr-3" />
                Schedule Event
              </Button>
              <Button variant="ghost" className="w-full justify-start">
                <TrendingUp className="w-4 h-4 mr-3" />
                Generate Report
              </Button>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="w-5 h-5 mr-2 text-yellow-400" />
                Recent Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                  <p className="text-yellow-400 text-sm font-medium">High Priority</p>
                  <p className="text-white text-xs mt-1">Fee payment deadline approaching for 5 students</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <p className="text-blue-400 text-sm font-medium">Information</p>
                  <p className="text-white text-xs mt-1">System maintenance scheduled for tonight</p>
                </div>
                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <p className="text-green-400 text-sm font-medium">Success</p>
                  <p className="text-white text-xs mt-1">Monthly backup completed successfully</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default RecentActivity