import React from 'react'

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  color,
  className = '',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center font-medium rounded-full transition-all duration-200'
  
  const variants = {
    default: 'bg-dark-700 text-dark-200 border border-white/10',
    primary: 'bg-primary-500/20 text-primary-400 border border-primary-500/30',
    secondary: 'bg-secondary-500/20 text-secondary-400 border border-secondary-500/30',
    success: 'bg-green-500/20 text-green-400 border border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
    info: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30',
    glass: 'bg-white/10 text-white border border-white/20 backdrop-blur-sm',
    outline: 'bg-transparent text-dark-300 border border-dark-600',
  }
  
  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  }

  const customColor = color ? `style={{ color: ${color} }}` : ''

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  )
}

// Role-specific badges
const RoleBadge = ({ role }) => {
  const roleStyles = {
    super_admin: { variant: 'primary', text: 'Super Admin' },
    admin: { variant: 'secondary', text: 'Admin' },
    teacher: { variant: 'success', text: 'Teacher' },
    student: { variant: 'info', text: 'Student' },
    parent: { variant: 'warning', text: 'Parent' },
    accountant: { variant: 'danger', text: 'Accountant' },
    receptionist: { variant: 'outline', text: 'Receptionist' },
  }

  const style = roleStyles[role] || { variant: 'default', text: role }

  return (
    <Badge variant={style.variant}>
      {style.text}
    </Badge>
  )
}

// Status badges
const StatusBadge = ({ status }) => {
  const statusStyles = {
    active: { variant: 'success', text: 'Active' },
    inactive: { variant: 'danger', text: 'Inactive' },
    pending: { variant: 'warning', text: 'Pending' },
    approved: { variant: 'success', text: 'Approved' },
    rejected: { variant: 'danger', text: 'Rejected' },
    completed: { variant: 'info', text: 'Completed' },
    in_progress: { variant: 'primary', text: 'In Progress' },
  }

  const style = statusStyles[status] || { variant: 'default', text: status }

  return (
    <Badge variant={style.variant}>
      {style.text}
    </Badge>
  )
}

export { Badge, RoleBadge, StatusBadge }