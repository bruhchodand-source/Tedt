import React, { useState } from 'react'
import { Eye, EyeOff, Search, Calendar, User, Mail, Lock } from 'lucide-react'

const Input = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  success = false,
  className = '',
  icon: Icon,
  showPasswordToggle = false,
  floating = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const inputTypes = {
    text: 'text',
    email: 'email',
    password: showPassword ? 'text' : 'password',
    number: 'number',
    tel: 'tel',
    url: 'url',
    search: 'search',
  }

  const getIconComponent = (iconName) => {
    const icons = {
      search: Search,
      calendar: Calendar,
      user: User,
      mail: Mail,
      lock: Lock,
    }
    return icons[iconName] || iconName
  }

  const IconComponent = Icon ? getIconComponent(Icon) : null

  const baseClasses = 'w-full bg-dark-800/50 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const stateClasses = error
    ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
    : success
    ? 'border-green-500 focus:ring-green-500 focus:border-green-500'
    : ''

  const iconClasses = IconComponent ? 'pl-12' : ''
  const paddingClasses = showPasswordToggle ? 'pr-12' : ''

  const classes = `${baseClasses} ${stateClasses} ${iconClasses} ${paddingClasses} ${className}`

  const inputElement = (
    <input
      type={inputTypes[type]}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={classes}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      {...props}
    />
  )

  if (floating) {
    return (
      <div className="relative">
        <div className="relative">
          {IconComponent && (
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <IconComponent className="w-5 h-5 text-dark-400" />
            </div>
          )}
          {inputElement}
          {showPasswordToggle && (
            <button
              type="button"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-400 hover:text-white transition-colors"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          )}
        </div>
        <label className={`absolute left-4 transition-all duration-200 pointer-events-none ${
          value || isFocused 
            ? '-top-2 left-4 text-xs text-primary-400 bg-dark-900 px-2 rounded' 
            : 'top-3 text-dark-400'
        }`}>
          {placeholder}
        </label>
      </div>
    )
  }

  return (
    <div className="relative">
      {IconComponent && (
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <IconComponent className="w-5 h-5 text-dark-400" />
        </div>
      )}
      {inputElement}
      {showPasswordToggle && (
        <button
          type="button"
          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-dark-400 hover:text-white transition-colors"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}
    </div>
  )
}

export { Input }