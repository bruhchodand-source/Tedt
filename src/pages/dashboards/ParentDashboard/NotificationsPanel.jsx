import { useState } from 'react'
import { Bell, BellRing, Check, CheckCircle, AlertTriangle, Info, Calendar, Award, MessageCircle, XCircle, Filter, Trash2, Settings } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@components/common/Card'
import { Button } from '@components/common/Button'
import { Badge } from '@components/common/Badge'

const NotificationsPanel = () => {
  const [filter, setFilter] = useState('all')
  const [notifications, setNotifications] = useState([
    { 
      id: 1, 
      type: 'attendance',
      title: 'Attendance Alert',
      message: 'Emma was marked absent for Mathematics class today',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-20T09:30:00',
      read: false,
      priority: 'high'
    },
    { 
      id: 2, 
      type: 'academic',
      title: 'New Homework Posted',
      message: 'A new homework assignment "Algebra Equations" has been posted for Math 10A',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-20T08:15:00',
      read: false,
      priority: 'medium'
    },
    { 
      id: 3, 
      type: 'fee',
      title: 'Fee Payment Reminder',
      message: 'Tuition fee for February is due on February 1st. Amount: $1,200',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-19T14:00:00',
      read: true,
      priority: 'high'
    },
    { 
      id: 4, 
      type: 'academic',
      title: 'Exam Results Available',
      message: 'Mid-term exam results for Mathematics are now available. Score: 92/100',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-18T16:30:00',
      read: true,
      priority: 'medium'
    },
    { 
      id: 5, 
      type: 'event',
      title: 'Parent-Teacher Meeting',
      message: 'Parent-teacher meeting scheduled for January 25th at 3:00 PM',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-18T10:00:00',
      read: false,
      priority: 'low'
    },
    { 
      id: 6, 
      type: 'announcement',
      title: 'School Holiday',
      message: 'School will be closed on January 26th for Republic Day',
      studentName: null,
      timestamp: '2024-01-17T12:00:00',
      read: true,
      priority: 'low'
    },
    { 
      id: 7, 
      type: 'achievement',
      title: 'Student Achievement',
      message: 'Emma has been awarded "Student of the Month" for January',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-16T09:00:00',
      read: true,
      priority: 'high'
    },
    { 
      id: 8, 
      type: 'attendance',
      title: 'Attendance Update',
      message: 'Emma has achieved 95% attendance this month',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-15T11:30:00',
      read: true,
      priority: 'low'
    },
    { 
      id: 9, 
      type: 'message',
      title: 'Message from Teacher',
      message: 'Emma is doing great in class! Keep up the excellent work.',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-14T15:45:00',
      read: false,
      priority: 'medium'
    },
    { 
      id: 10, 
      type: 'fee',
      title: 'Payment Confirmation',
      message: 'January tuition fee payment of $1,200 has been received',
      studentName: 'Emma Johnson',
      timestamp: '2024-01-13T10:20:00',
      read: true,
      priority: 'low'
    }
  ])

  const filterOptions = [
    { value: 'all', label: 'All' },
    { value: 'unread', label: 'Unread' },
    { value: 'high', label: 'High Priority' },
    { value: 'attendance', label: 'Attendance' },
    { value: 'academic', label: 'Academic' },
    { value: 'fee', label: 'Fees' },
    { value: 'event', label: 'Events' }
  ]

  const typeIcons = {
    attendance: { icon: Calendar, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    academic: { icon: Info, color: 'text-purple-400', bg: 'bg-purple-400/10' },
    fee: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-400/10' },
    event: { icon: Calendar, color: 'text-green-400', bg: 'bg-green-400/10' },
    announcement: { icon: Bell, color: 'text-cyan-400', bg: 'bg-cyan-400/10' },
    achievement: { icon: Award, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    message: { icon: MessageCircle, color: 'text-pink-400', bg: 'bg-pink-400/10' }
  }

  const priorityColors = {
    high: 'border-red-500/50',
    medium: 'border-yellow-500/50',
    low: 'border-green-500/50'
  }

  const getFilteredNotifications = () => {
    let filtered = notifications

    if (filter === 'unread') {
      filtered = filtered.filter(n => !n.read)
    } else if (filter === 'high') {
      filtered = filtered.filter(n => n.priority === 'high')
    } else if (filter !== 'all') {
      filtered = filtered.filter(n => n.type === filter)
    }

    return filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  }

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  const getRelativeTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minutes ago`
    if (diffHours < 24) return `${diffHours} hours ago`
    if (diffDays === 1) return 'Yesterday'
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const unreadCount = notifications.filter(n => !n.read).length
  const filteredNotifications = getFilteredNotifications()

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient bg-gradient-to-r from-blue-400 to-purple-400">
            Notifications
          </h1>
          <p className="text-gray-400 mt-1">Stay updated with your child's school activities</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="glass"
            className="gap-2"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <Check size={20} />
            Mark All Read
          </Button>
          <Button 
            variant="glass"
            className="gap-2"
          >
            <Settings size={20} />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {notifications.length}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <BellRing size={16} />
              All notifications
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">Unread</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-400 group-hover:text-red-300 transition-colors">
              {unreadCount}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <Bell size={16} />
              New alerts
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">High Priority</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-400 group-hover:text-yellow-300 transition-colors">
              {notifications.filter(n => n.priority === 'high').length}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <AlertTriangle size={16} />
              Important
            </div>
          </CardContent>
        </Card>

        <Card variant="stats" className="group hover-lift">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-400">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-400 group-hover:text-green-300 transition-colors">
              {notifications.filter(n => {
                const diffDays = Math.floor((new Date() - new Date(n.timestamp)) / 86400000)
                return diffDays <= 7
              }).length}
            </div>
            <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
              <Calendar size={16} />
              Recent
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card className="glass-card border border-white/10">
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 mr-4">
              <Filter size={16} className="text-gray-400" />
              <span className="text-sm text-gray-400">Filter:</span>
            </div>
            {filterOptions.map(option => (
              <button
                key={option.value}
                onClick={() => setFilter(option.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === option.value
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card className="glass-card border border-white/10">
            <CardContent className="p-12 text-center">
              <Bell size={64} className="mx-auto text-gray-500 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Notifications</h3>
              <p className="text-gray-400">You're all caught up! Check back later for updates.</p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const TypeIcon = typeIcons[notification.type]?.icon || Bell
            const typeConfig = typeIcons[notification.type] || { color: 'text-gray-400', bg: 'bg-gray-400/10' }

            return (
              <Card
                key={notification.id}
                className={`glass-card border transition-all hover-lift ${
                  !notification.read ? 'border-l-4 ' + priorityColors[notification.priority] : 'border-l-4 border-transparent opacity-75'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-xl ${typeConfig.bg} ${typeConfig.color} flex-shrink-0`}>
                      <TypeIcon size={24} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-white">{notification.title}</h3>
                            {!notification.read && (
                              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            )}
                            <Badge variant={notification.priority === 'high' ? 'danger' : notification.priority === 'medium' ? 'warning' : 'default'}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-gray-300 text-sm mb-2">{notification.message}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{getRelativeTime(notification.timestamp)}</span>
                            {notification.type && (
                              <Badge variant="default" className="text-xs">
                                {notification.type}
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 flex-shrink-0">
                          {!notification.read && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                              title="Mark as read"
                            >
                              <CheckCircle size={18} className="text-green-400" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 size={18} className="text-red-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>

      {/* Load More */}
      {filteredNotifications.length > 0 && (
        <div className="text-center">
          <Button variant="glass" className="w-full md:w-auto">
            Load More Notifications
          </Button>
        </div>
      )}
    </div>
  )
}

export default NotificationsPanel
