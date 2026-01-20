/**
 * Home Page - Ultra-Modern Landing Page for Advanced School Management System
 * 
 * Features:
 * - Hero section with 3D animated dashboard preview
 * - Feature showcase with hover-lift cards
 * - Role-based preview tabs (all 7 roles)
 * - Animated statistics counters
 * - Minimal footer with glow separators & icons
 * - Fully responsive design
 * 
 * @component
 * @returns {JSX.Element} The main home page component
 */

import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@constants/routes'
import { ROLES, ROLE_LABELS } from '@constants/roles'
import HeroSection from '@components/home/HeroSection'
import {
  BookOpen,
  Users,
  BarChart3,
  Shield,
  Zap,
  Globe,
  Mail,
  Phone,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  GraduationCap,
  UserCog,
  Briefcase,
  CreditCard,
  Headphones,
} from 'lucide-react'

// Feature cards data
const FEATURES = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: 'Academic Management',
    description: 'Comprehensive tools for curriculum planning, class scheduling, and student performance tracking.',
    color: 'text-primary-400',
    bgColor: 'bg-primary-500/10',
    glow: 'glow-blue',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Student Information',
    description: 'Complete student profiles with attendance records, grades, disciplinary history, and more.',
    color: 'text-secondary-400',
    bgColor: 'bg-secondary-500/10',
    glow: 'glow-purple',
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: 'Real-time Analytics',
    description: 'Advanced analytics and reporting with AI-powered insights for data-driven decisions.',
    color: 'text-accent-400',
    bgColor: 'bg-accent-500/10',
    glow: 'glow-green',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Enterprise Security',
    description: 'Bank-level security with role-based access, encryption, and compliance standards.',
    color: 'text-info-400',
    bgColor: 'bg-info-500/10',
    glow: 'glow-cyan',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'AI-Powered Insights',
    description: 'Smart recommendations for student performance, attendance patterns, and resource allocation.',
    color: 'text-warning-400',
    bgColor: 'bg-warning-500/10',
    glow: 'glow-yellow',
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: 'Multi-School Support',
    description: 'Manage multiple schools, campuses, or educational institutions from a single platform.',
    color: 'text-danger-400',
    bgColor: 'bg-danger-500/10',
    glow: 'glow-red',
  },
]

// Statistics data
const STATISTICS = [
  { value: 5000, suffix: '+', label: 'Students Enrolled', icon: <Users /> },
  { value: 200, suffix: '+', label: 'Teachers & Staff', icon: <GraduationCap /> },
  { value: 50, suffix: '+', label: 'Courses & Subjects', icon: <BookOpen /> },
  { value: 99, suffix: '%', label: 'Satisfaction Rate', icon: <Zap /> },
]

// Role previews data
const ROLE_PREVIEWS = {
  [ROLES.SUPER_ADMIN]: {
    icon: <UserCog className="w-12 h-12" />,
    title: 'Super Admin Dashboard',
    description: 'Complete system control with school management, user administration, and system health monitoring.',
    features: ['Multi-school management', 'System configuration', 'User administration', 'Advanced reporting'],
    color: 'text-purple-400',
  },
  [ROLES.ADMIN]: {
    icon: <Briefcase className="w-12 h-12" />,
    title: 'Admin Dashboard',
    description: 'School-wide oversight including academic management, student records, and staff coordination.',
    features: ['Academic oversight', 'Student management', 'Teacher coordination', 'Report generation'],
    color: 'text-blue-400',
  },
  [ROLES.TEACHER]: {
    icon: <GraduationCap className="w-12 h-12" />,
    title: 'Teacher Dashboard',
    description: 'Classroom management tools including attendance, grading, assignments, and student progress tracking.',
    features: ['Class schedules', 'Attendance marking', 'Grade management', 'Student monitoring'],
    color: 'text-cyan-400',
  },
  [ROLES.STUDENT]: {
    icon: <Users className="w-12 h-12" />,
    title: 'Student Portal',
    description: 'Personal learning hub with grades, assignments, attendance records, and announcements.',
    features: ['View grades', 'Submit assignments', 'Check attendance', 'Access resources'],
    color: 'text-green-400',
  },
  [ROLES.PARENT]: {
    icon: <UserCog className="w-12 h-12" />,
    title: 'Parent Portal',
    description: 'Stay connected with your child\'s education progress, attendance, and school communications.',
    features: ['Child progress', 'Attendance reports', 'School announcements', 'Teacher communication'],
    color: 'text-yellow-400',
  },
  [ROLES.ACCOUNTANT]: {
    icon: <CreditCard className="w-12 h-12" />,
    title: 'Finance Dashboard',
    description: 'Complete financial management including fee collection, expenses, payroll, and financial reports.',
    features: ['Fee collection', 'Expense tracking', 'Payroll management', 'Financial reports'],
    color: 'text-orange-400',
  },
  [ROLES.RECEPTIONIST]: {
    icon: <Headphones className="w-12 h-12" />,
    title: 'Front Desk Dashboard',
    description: 'Visitor management, inquiry handling, and front office operations in one streamlined interface.',
    features: ['Visitor management', 'Inquiry handling', 'Phone directory', 'Daily tasks'],
    color: 'text-pink-400',
  },
}

// Animated counter component
const AnimatedCounter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const duration = 2000 // 2 seconds
  const steps = 60
  const increment = value / steps
  const stepDuration = duration / steps

  useEffect(() => {
    let timer
    let currentCount = 0

    const animate = () => {
      currentCount += increment
      if (currentCount < value) {
        setCount(Math.floor(currentCount))
        timer = setTimeout(animate, stepDuration)
      } else {
        setCount(value)
      }
    }

    animate()

    return () => clearTimeout(timer)
  }, [value, increment, stepDuration])

  return <span>{count.toLocaleString()}{suffix}</span>
}

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [selectedRole, setSelectedRole] = useState(ROLES.STUDENT)
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  // Auto-rotate role preview tabs
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % Object.keys(ROLE_PREVIEWS).length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const roles = Object.keys(ROLE_PREVIEWS)
  const selectedRoleData = ROLE_PREVIEWS[roles[activeTab]]

  return (
    <div className="page-wrapper">
      <div className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {/* Hero Section */}
        <HeroSection />

        {/* Features Section */}
        <section className="section relative">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
                Powerful Features
              </h2>
              <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                Everything you need to manage your educational institution efficiently
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURES.map((feature, index) => (
                <div
                  key={index}
                  className={`card hover-lift ${feature.glow} glass-card-strong`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`${feature.bgColor} ${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gradient mb-3">{feature.title}</h3>
                  <p className="text-dark-300">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="section relative overflow-hidden">
          {/* Animated background gradient */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 50%, var(--color-accent) 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 8s ease infinite',
            }}
          ></div>

          <div className="container-custom relative z-10">
            <div className="glass-card-strong rounded-3xl p-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {STATISTICS.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className={`${stat.icon ? 'mb-4' : ''} flex justify-center mb-4`}>
                      <div className="w-12 h-12 bg-primary-500/20 rounded-full flex items-center justify-center text-primary-400">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-dark-300">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Role-Based Preview Section */}
        <section className="section">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
                Tailored for Every Role
              </h2>
              <p className="text-xl text-dark-300 max-w-2xl mx-auto">
                Experience a personalized dashboard designed for your specific needs
              </p>
            </div>

            {/* Role Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {roles.map((role, index) => (
                <button
                  key={role}
                  onClick={() => {
                    setActiveTab(index)
                    setSelectedRole(role)
                  }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    activeTab === index
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/50 scale-105'
                      : 'glass-card text-dark-300 hover:text-white hover:bg-dark-800'
                  }`}
                >
                  {ROLE_LABELS[role]}
                </button>
              ))}
            </div>

            {/* Role Preview Card */}
            <div className="max-w-4xl mx-auto">
              <div className="glass-card-strong rounded-3xl p-8 md:p-12 hover-lift">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  {/* Left: Role Icon and Info */}
                  <div>
                    <div className={`${selectedRoleData.color} mb-6`}>
                      {selectedRoleData.icon}
                    </div>
                    <h3 className="text-3xl font-bold text-gradient mb-4">
                      {selectedRoleData.title}
                    </h3>
                    <p className="text-dark-300 mb-6">
                      {selectedRoleData.description}
                    </p>
                    <Link
                      to={ROUTES.LOGIN}
                      className="btn-primary glow-animate-blue hover-lift"
                    >
                      Try {ROLE_LABELS[roles[activeTab]]} Dashboard
                    </Link>
                  </div>

                  {/* Right: Features List */}
                  <div>
                    <div className="glass-card rounded-2xl p-6">
                      <h4 className="text-lg font-semibold text-gradient mb-4">
                        Key Features
                      </h4>
                      <ul className="space-y-3">
                        {selectedRoleData.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-3 text-dark-300"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section relative overflow-hidden">
          {/* Animated background */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
              backgroundSize: '200% 200%',
              animation: 'gradient-shift 6s ease infinite',
            }}
          ></div>

          <div className="container-custom relative z-10">
            <div className="glass-card-strong rounded-3xl p-12 md:p-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
                Ready to Transform Your School?
              </h2>
              <p className="text-xl text-dark-300 mb-8 max-w-2xl mx-auto">
                Join thousands of educational institutions already using our platform
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to={ROUTES.LOGIN}
                  className="btn-primary glow-animate-blue hover-lift text-lg px-8 py-4"
                >
                  Get Started Free
                  <span className="ml-2">→</span>
                </Link>
                <button className="btn-glass glow-animate-purple hover-lift text-lg px-8 py-4">
                  Schedule Demo
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="section border-t border-dark-800">
          <div className="container-custom">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
              {/* Brand */}
              <div>
                <h3 className="text-2xl font-bold text-gradient mb-4">Tedt</h3>
                <p className="text-dark-300 mb-6">
                  Advanced School Management System for modern educational institutions.
                </p>
                <div className="flex gap-4">
                  <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold text-gradient mb-4">Quick Links</h4>
                <ul className="space-y-3">
                  <li>
                    <Link to={ROUTES.HOME} className="text-dark-300 hover:text-primary-400 transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.LOGIN} className="text-dark-300 hover:text-primary-400 transition-colors">
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to={ROUTES.FORGOT_PASSWORD} className="text-dark-300 hover:text-primary-400 transition-colors">
                      Forgot Password
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="text-lg font-semibold text-gradient mb-4">Contact</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-dark-300">
                    <Mail className="w-4 h-4 text-primary-400" />
                    <span>support@tedt.com</span>
                  </li>
                  <li className="flex items-center gap-3 text-dark-300">
                    <Phone className="w-4 h-4 text-primary-400" />
                    <span>+1 (555) 123-4567</span>
                  </li>
                  <li className="flex items-center gap-3 text-dark-300">
                    <MapPin className="w-4 h-4 text-primary-400" />
                    <span>123 Education Street</span>
                  </li>
                </ul>
              </div>

              {/* Newsletter */}
              <div>
                <h4 className="text-lg font-semibold text-gradient mb-4">Newsletter</h4>
                <p className="text-dark-300 mb-4">
                  Stay updated with latest features and updates.
                </p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter email"
                    className="flex-1 px-4 py-2 rounded-lg bg-dark-800 border border-dark-700 focus:border-primary-500 focus:outline-none"
                  />
                  <button className="btn-primary px-4 py-2">
                    <Zap className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-dark-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-dark-400 text-sm">
                © 2024 Tedt. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm">
                <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="text-dark-400 hover:text-primary-400 transition-colors">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default Home
