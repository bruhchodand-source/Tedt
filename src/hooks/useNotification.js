import { useState, useCallback } from 'react'

export const useNotification = () => {
  const [notifications, setNotifications] = useState([])

  // Add new notification
  const showNotification = useCallback(({
    type = 'info', // 'success', 'error', 'warning', 'info'
    title,
    message,
    duration = 5000, // Auto dismiss duration in ms
    persistent = false, // Don't auto dismiss
    action, // { label, onClick }
    ...props
  }) => {
    const id = Date.now()
    const notification = {
      id,
      type,
      title,
      message,
      duration,
      persistent,
      action,
      timestamp: new Date(),
      ...props
    }

    setNotifications(prev => [...prev, notification])

    // Auto dismiss if not persistent
    if (!persistent && duration > 0) {
      setTimeout(() => {
        dismissNotification(id)
      }, duration)
    }

    return id
  }, [])

  // Dismiss notification
  const dismissNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id))
  }, [])

  // Clear all notifications
  const clearAll = useCallback(() => {
    setNotifications([])
  }, [])

  // Success notification
  const success = useCallback((title, message, options = {}) => {
    return showNotification({
      type: 'success',
      title,
      message,
      ...options
    })
  }, [showNotification])

  // Error notification
  const error = useCallback((title, message, options = {}) => {
    return showNotification({
      type: 'error',
      title,
      message,
      duration: 8000, // Errors stay longer
      ...options
    })
  }, [showNotification])

  // Warning notification
  const warning = useCallback((title, message, options = {}) => {
    return showNotification({
      type: 'warning',
      title,
      message,
      ...options
    })
  }, [showNotification])

  // Info notification
  const info = useCallback((title, message, options = {}) => {
    return showNotification({
      type: 'info',
      title,
      message,
      ...options
    })
  }, [showNotification])

  // Get notification icon
  const getNotificationIcon = (type) => {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ',
    }
    return icons[type] || 'ℹ'
  }

  // Get notification color
  const getNotificationColor = (type) => {
    const colors = {
      success: 'green',
      error: 'red',
      warning: 'yellow',
      info: 'blue',
    }
    return colors[type] || 'blue'
  }

  return {
    notifications,
    showNotification,
    dismissNotification,
    clearAll,
    success,
    error,
    warning,
    info,
    getNotificationIcon,
    getNotificationColor
  }
}