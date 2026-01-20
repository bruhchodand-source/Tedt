import { useState, useEffect } from 'react'

export const useDashboard = () => {
  const [dashboardData, setDashboardData] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Initialize dashboard data
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true)
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800))
        
        // Mock dashboard data based on common needs
        const mockData = {
          stats: {
            totalStudents: 1250,
            totalTeachers: 85,
            totalClasses: 48,
            attendanceRate: 94.5,
            totalRevenue: 125000,
            pendingTasks: 12,
          },
          recentActivities: [
            { id: 1, type: 'student_registered', message: 'New student John Doe registered', time: '2 hours ago' },
            { id: 2, type: 'fee_payment', message: 'Fee payment received from Jane Smith', time: '4 hours ago' },
            { id: 3, type: 'exam_uploaded', message: 'Mathematics exam results uploaded', time: '1 day ago' },
            { id: 4, type: 'teacher_assigned', message: 'Teacher assigned to Science class', time: '2 days ago' },
          ],
          notifications: [
            { id: 1, type: 'warning', message: 'Fee payment overdue for 5 students', priority: 'high' },
            { id: 2, type: 'info', message: 'Parent-teacher meeting scheduled for next week', priority: 'medium' },
            { id: 3, type: 'success', message: 'School annual report completed', priority: 'low' },
          ],
          quickActions: [
            { id: 1, title: 'Add Student', icon: 'UserPlus', path: '/dashboard/add-student' },
            { id: 2, title: 'Mark Attendance', icon: 'CheckCircle', path: '/dashboard/mark-attendance' },
            { id: 3, title: 'Generate Report', icon: 'FileText', path: '/dashboard/reports' },
            { id: 4, title: 'Send Notification', icon: 'Bell', path: '/dashboard/notifications' },
          ]
        }

        setDashboardData(mockData)
      } catch (err) {
        setError('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  // Update dashboard data
  const updateData = (section, data) => {
    setDashboardData(prev => ({
      ...prev,
      [section]: data
    }))
  }

  // Add new activity
  const addActivity = (activity) => {
    const newActivity = {
      id: Date.now(),
      ...activity,
      time: 'Just now'
    }
    
    setDashboardData(prev => ({
      ...prev,
      recentActivities: [newActivity, ...prev.recentActivities]
    }))
  }

  // Add notification
  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      ...notification,
      time: 'Just now'
    }
    
    setDashboardData(prev => ({
      ...prev,
      notifications: [newNotification, ...prev.notifications]
    }))
  }

  // Mark notification as read
  const markNotificationRead = (id) => {
    setDashboardData(prev => ({
      ...prev,
      notifications: prev.notifications.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    }))
  }

  // Clear all notifications
  const clearNotifications = () => {
    setDashboardData(prev => ({
      ...prev,
      notifications: []
    }))
  }

  // Refresh dashboard data
  const refreshData = () => {
    setLoading(true)
    setError(null)
    
    // Simulate refresh
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  return {
    dashboardData,
    loading,
    error,
    updateData,
    addActivity,
    addNotification,
    markNotificationRead,
    clearNotifications,
    refreshData
  }
}