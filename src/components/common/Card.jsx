import React from 'react'

const Card = ({
  children,
  className = '',
  variant = 'default',
  padding = 'default',
  hover = false,
  ...props
}) => {
  const baseClasses = 'glass-card rounded-2xl border border-white/10 backdrop-blur-xl transition-all duration-200'
  
  const variants = {
    default: 'bg-dark-800/50',
    elevated: 'bg-dark-800/70 shadow-xl',
    glass: 'bg-white/5',
    stats: 'bg-gradient-to-br from-dark-800/80 to-dark-900/80',
    feature: 'bg-gradient-to-br from-primary-500/10 to-secondary-500/10 border-primary-500/20',
  }
  
  const paddings = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  }

  const hoverClasses = hover ? 'hover:scale-105 hover:shadow-2xl hover:border-white/20 cursor-pointer' : ''

  const classes = `${baseClasses} ${variants[variant]} ${paddings[padding]} ${hoverClasses} ${className}`

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={`mb-4 ${className}`} {...props}>
    {children}
  </div>
)

const CardTitle = ({ children, className = '', ...props }) => (
  <h3 className={`text-xl font-semibold text-white mb-2 ${className}`} {...props}>
    {children}
  </h3>
)

const CardContent = ({ children, className = '', ...props }) => (
  <div className={`${className}`} {...props}>
    {children}
  </div>
)

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`mt-6 pt-4 border-t border-white/10 ${className}`} {...props}>
    {children}
  </div>
)

export { Card, CardHeader, CardTitle, CardContent, CardFooter }