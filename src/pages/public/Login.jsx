/**
 * Login Page - Ultra-Modern Login Page for Advanced School Management System
 * 
 * Features:
 * - Glass card layout centered
 * - Floating labels animation
 * - Role selector (card grid)
 * - 7 roles: Super Admin, Admin, Teacher, Student, Parent, Accountant, Receptionist
 * - Animated submit button with glow
 * - Forgot Password link
 * - "Don't have account" link
 * - Mock authentication integration with AuthContext
 * - Smooth transitions & micro-interactions
 * - Fully responsive
 * 
 * @component
 * @returns {JSX.Element} The login page component
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@hooks/useAuth'
import { ROUTES } from '@constants/routes'
import { ROLES, ROLE_LABELS, ROLE_COLORS } from '@constants/roles'
import { TEMP_ACCOUNTS } from '@data/tempAccounts'
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  GraduationCap,
  UserCog,
  Briefcase,
  CreditCard,
  Headphones,
  ArrowRight,
  AlertCircle,
  Shield,
  Loader2,
} from 'lucide-react'

// Role card data with icons
const ROLE_CARDS = {
  [ROLES.SUPER_ADMIN]: {
    icon: <UserCog className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.SUPER_ADMIN],
    colorClass: 'border-purple-500/50 hover:border-purple-400 hover:bg-purple-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.SUPER_ADMIN),
  },
  [ROLES.ADMIN]: {
    icon: <Briefcase className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.ADMIN],
    colorClass: 'border-blue-500/50 hover:border-blue-400 hover:bg-blue-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.ADMIN),
  },
  [ROLES.TEACHER]: {
    icon: <GraduationCap className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.TEACHER],
    colorClass: 'border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.TEACHER),
  },
  [ROLES.STUDENT]: {
    icon: <User className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.STUDENT],
    colorClass: 'border-green-500/50 hover:border-green-400 hover:bg-green-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.STUDENT),
  },
  [ROLES.PARENT]: {
    icon: <UserCog className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.PARENT],
    colorClass: 'border-yellow-500/50 hover:border-yellow-400 hover:bg-yellow-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.PARENT),
  },
  [ROLES.ACCOUNTANT]: {
    icon: <CreditCard className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.ACCOUNTANT],
    colorClass: 'border-orange-500/50 hover:border-orange-400 hover:bg-orange-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.ACCOUNTANT),
  },
  [ROLES.RECEPTIONIST]: {
    icon: <Headphones className="w-8 h-8" />,
    label: ROLE_LABELS[ROLES.RECEPTIONIST],
    colorClass: 'border-pink-500/50 hover:border-pink-400 hover:bg-pink-500/10',
    account: TEMP_ACCOUNTS.find(a => a.role === ROLES.RECEPTIONIST),
  },
}

// Floating label input component
const FloatingLabelInput = ({
  type,
  id,
  label,
  value,
  onChange,
  icon: Icon,
  showPasswordToggle = false,
  showPassword = false,
  onTogglePassword,
  error,
}) => {
  return (
    <div className="relative">
      {/* Icon */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400">
        <Icon className="w-5 h-5" />
      </div>

      {/* Password toggle */}
      {showPasswordToggle && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-primary-400 transition-colors"
        >
          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
        </button>
      )}

      {/* Input */}
      <input
        type={showPassword ? 'text' : type}
        id={id}
        value={value}
        onChange={onChange}
        className={`peer w-full pl-12 pr-12 py-4 bg-dark-800/50 border-2 rounded-xl transition-all duration-300
          ${error ? 'border-red-500/50 focus:border-red-500' : 'border-dark-700 focus:border-primary-500'}
          focus:outline-none focus:ring-2 focus:ring-primary-500/20
          text-white placeholder-transparent`}
        placeholder={label}
      />

      {/* Floating label */}
      <label
        htmlFor={id}
        className={`absolute left-12 top-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none
          ${value || (document.activeElement?.id === id)
            ? '-translate-y-8 text-xs text-primary-400'
            : 'text-dark-400 text-base'
          }`}
      >
        {label}
      </label>

      {/* Error message */}
      {error && (
        <div className="absolute -bottom-6 left-0 flex items-center gap-1 text-red-400 text-sm">
          <AlertCircle className="w-3 h-3" />
          {error}
        </div>
      )}
    </div>
  )
}

const Login = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [selectedRole, setSelectedRole] = useState(ROLES.STUDENT)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleRoleSelect = (role) => {
    setSelectedRole(role)
    // Auto-fill credentials for selected role
    const roleAccount = ROLE_CARDS[role].account
    if (roleAccount) {
      setFormData({
        email: roleAccount.email,
        password: roleAccount.password,
      })
      setError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Call login function from AuthContext
      const result = await login(formData.email, formData.password)

      if (result.success) {
        setSuccess(true)
        // Redirect to dashboard after successful login
        setTimeout(() => {
          navigate(ROUTES.DASHBOARD)
        }, 500)
      } else {
        setError(result.error || 'Login failed. Please try again.')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleQuickLogin = (role) => {
    setSelectedRole(role)
    const roleAccount = ROLE_CARDS[role].account
    if (roleAccount) {
      setFormData({
        email: roleAccount.email,
        password: roleAccount.password,
      })
      setError('')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12 px-4">
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 50%, var(--color-accent) 100%)',
          backgroundSize: '200% 200%',
          animation: 'gradient-shift 8s ease infinite',
        }}
      ></div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary-500 opacity-30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float-slow ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Login Form Card */}
          <div className="glass-card-strong rounded-3xl p-8 md:p-12">
            {/* Logo/Brand */}
            <div className="text-center mb-8">
              <Link to={ROUTES.HOME} className="inline-block">
                <h1 className="text-3xl font-bold text-gradient">Tedt</h1>
              </Link>
              <p className="text-dark-300 mt-2">Advanced School Management System</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-300 text-sm">
                Login successful! Redirecting to dashboard...
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="mb-8">
                <FloatingLabelInput
                  type="email"
                  id="email"
                  label="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  icon={Mail}
                  error={!formData.email && error ? 'Email is required' : ''}
                />
              </div>

              {/* Password Input */}
              <div className="mb-8">
                <FloatingLabelInput
                  type="password"
                  id="password"
                  label="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  icon={Lock}
                  showPasswordToggle
                  showPassword={showPassword}
                  onTogglePassword={() => setShowPassword(!showPassword)}
                  error={!formData.password && error ? 'Password is required' : ''}
                />
              </div>

              {/* Forgot Password */}
              <div className="text-right mb-6">
                <Link
                  to={ROUTES.FORGOT_PASSWORD}
                  className="text-sm text-primary-400 hover:text-primary-300 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || success}
                className="w-full btn-primary glow-animate-blue hover-lift py-4 text-lg font-semibold
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                  flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Signing in...
                  </>
                ) : success ? (
                  <>
                    Success!
                    <ArrowRight className="w-5 h-5" />
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Register Link */}
            <p className="text-center mt-8 text-dark-300">
              Don't have an account?{' '}
              <Link
                to={ROUTES.REGISTER}
                className="text-primary-400 hover:text-primary-300 transition-colors font-semibold"
              >
                Sign up
              </Link>
            </p>

            {/* Back to Home */}
            <div className="text-center mt-4">
              <Link
                to={ROUTES.HOME}
                className="text-sm text-dark-400 hover:text-primary-400 transition-colors flex items-center justify-center gap-1"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                Back to Home
              </Link>
            </div>
          </div>

          {/* Right: Role Selection */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gradient mb-2">
                Select Your Role
              </h2>
              <p className="text-dark-300">
                Choose your role to auto-fill login credentials
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(ROLE_CARDS).map(([role, data]) => (
                <button
                  key={role}
                  onClick={() => handleRoleSelect(role)}
                  type="button"
                  className={`glass-card rounded-2xl p-6 text-left transition-all duration-300
                    ${selectedRole === role
                      ? `ring-2 ring-primary-500 ${data.colorClass} scale-105`
                      : 'border-dark-700 hover:border-dark-600 hover:scale-102'
                    }
                    hover-lift`}
                >
                  <div className={`mb-3 ${selectedRole === role ? 'text-primary-400' : 'text-dark-400'}`}>
                    {data.icon}
                  </div>
                  <h3 className="font-semibold text-white mb-1">{data.label}</h3>
                  <p className="text-xs text-dark-400">
                    {data.account?.email}
                  </p>
                  {selectedRole === role && (
                    <div className="mt-2 text-xs text-primary-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Credentials auto-filled
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Quick Login Tips */}
            <div className="glass-card rounded-2xl p-6 mt-6">
              <h3 className="font-semibold text-gradient mb-4">Quick Login Tips</h3>
              <ul className="space-y-3 text-sm text-dark-300">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0"></div>
                  <span>Click any role card to auto-fill credentials</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0"></div>
                  <span>Demo accounts are pre-configured for testing</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0"></div>
                  <span>Password is shown as dots for security</span>
                </li>
              </ul>
            </div>

            {/* Selected Role Info */}
            {selectedRole && ROLE_CARDS[selectedRole].account && (
              <div className="glass-card rounded-2xl p-6 border-primary-500/30">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${ROLE_COLORS[selectedRole].split(' ')[0]} ${ROLE_COLORS[selectedRole].split(' ')[1]}`}>
                    {ROLE_CARDS[selectedRole].icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">
                      {ROLE_CARDS[selectedRole].account.name}
                    </h4>
                    <p className="text-sm text-dark-400">
                      {ROLE_LABELS[selectedRole]}
                    </p>
                  </div>
                </div>
                <div className="text-xs text-dark-400 space-y-1">
                  <div><span className="text-dark-500">Email:</span> {ROLE_CARDS[selectedRole].account.email}</div>
                  <div><span className="text-dark-500">Password:</span> ••••••••</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-dark-500 text-sm">
            <Shield className="w-4 h-4" />
            <span>Secured with enterprise-grade encryption</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
