import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { 
  Home, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  DollarSign, 
  FileText, 
  BarChart3, 
  Settings, 
  User, 
  Bell, 
  ClipboardList,
  Calculator,
  MessageSquare,
  Clock,
  Target,
  BookMarked,
  Award,
  TrendingUp,
  AlertCircle,
  UserCheck,
  PhoneCall,
  Building
} from 'lucide-react'
import { useAuth } from '@hooks/useAuth'
import { ROUTES } from '@constants/routes'

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth()
  const navigate = useNavigate()

  // Navigation items based on user role
  const getNavItems = () => {
    const baseItems = [
      { icon: Home, label: 'Dashboard', path: '/dashboard', roles: ['all'] }
    ]

    const roleSpecificItems = {
      super_admin: [
        { icon: Building, label: 'System Overview', path: '/dashboard/system-overview', roles: ['super_admin'] },
        { icon: BarChart3, label: 'System Health', path: '/dashboard/system-health', roles: ['super_admin'] },
        { icon: Users, label: 'User Management', path: '/dashboard/users', roles: ['super_admin'] },
        { icon: Settings, label: 'System Settings', path: '/dashboard/settings', roles: ['super_admin'] },
      ],
      admin: [
        { icon: TrendingUp, label: 'Academic Overview', path: '/dashboard/academic-overview', roles: ['admin'] },
        { icon: Users, label: 'Student Statistics', path: '/dashboard/student-stats', roles: ['admin'] },
        { icon: Clock, label: 'Recent Activity', path: '/dashboard/recent-activity', roles: ['admin'] },
        { icon: Settings, label: 'School Settings', path: '/dashboard/school-settings', roles: ['admin'] },
      ],
      teacher: [
        { icon: BookOpen, label: 'Class Overview', path: '/dashboard/class-overview', roles: ['teacher'] },
        { icon: UserCheck, label: 'Attendance', path: '/dashboard/attendance', roles: ['teacher'] },
        { icon: ClipboardList, label: 'Homework', path: '/dashboard/homework', roles: ['teacher'] },
        { icon: Award, label: 'Exams', path: '/dashboard/exams', roles: ['teacher'] },
        { icon: Users, label: 'My Students', path: '/dashboard/my-students', roles: ['teacher'] },
      ],
      student: [
        { icon: Calendar, label: 'Timetable', path: '/dashboard/timetable', roles: ['student'] },
        { icon: BookMarked, label: 'Homework', path: '/dashboard/homework', roles: ['student'] },
        { icon: Award, label: 'Exam Results', path: '/dashboard/exam-results', roles: ['student'] },
        { icon: FileText, label: 'Study Materials', path: '/dashboard/study-materials', roles: ['student'] },
        { icon: Target, label: 'Progress', path: '/dashboard/progress', roles: ['student'] },
      ],
      parent: [
        { icon: User, label: 'Child Overview', path: '/dashboard/child-overview', roles: ['parent'] },
        { icon: Clock, label: 'Attendance', path: '/dashboard/child-attendance', roles: ['parent'] },
        { icon: DollarSign, label: 'Fees Status', path: '/dashboard/fees-status', roles: ['parent'] },
        { icon: Bell, label: 'Notifications', path: '/dashboard/notifications', roles: ['parent'] },
        { icon: MessageSquare, label: 'Communication', path: '/dashboard/communication', roles: ['parent'] },
      ],
      accountant: [
        { icon: DollarSign, label: 'Fee Collection', path: '/dashboard/fee-collection', roles: ['accountant'] },
        { icon: Calculator, label: 'Expense Tracker', path: '/dashboard/expenses', roles: ['accountant'] },
        { icon: FileText, label: 'Invoices', path: '/dashboard/invoices', roles: ['accountant'] },
        { icon: Users, label: 'Salary Management', path: '/dashboard/salaries', roles: ['accountant'] },
        { icon: BarChart3, label: 'Financial Reports', path: '/dashboard/financial-reports', roles: ['accountant'] },
      ],
      receptionist: [
        { icon: MessageSquare, label: 'Inquiries', path: '/dashboard/inquiries', roles: ['receptionist'] },
        { icon: PhoneCall, label: 'Visitor Log', path: '/dashboard/visitor-log', roles: ['receptionist'] },
        { icon: User, label: 'Admissions', path: '/dashboard/admissions', roles: ['receptionist'] },
        { icon: Calendar, label: 'Appointments', path: '/dashboard/appointments', roles: ['receptionist'] },
      ]
    }

    const allItems = [...baseItems]
    
    Object.values(roleSpecificItems).forEach(roleItems => {
      allItems.push(...roleItems)
    })

    // Filter items based on user role
    return allItems.filter(item => 
      item.roles.includes('all') || item.roles.includes(user?.role)
    )
  }

  const navItems = getNavItems()

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 glass-card border-r border-white/10 backdrop-blur-xl transition-transform duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* User Info */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">
                  {user?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">{user?.name}</p>
                <p className="text-xs text-dark-400 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => window.innerWidth < 1024 && onClose()}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                      : 'text-dark-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-white/10 space-y-2">
            <NavLink
              to="/dashboard/profile"
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'text-dark-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              <User className="w-5 h-5" />
              <span className="font-medium">Profile</span>
            </NavLink>
            
            <NavLink
              to="/dashboard/settings"
              onClick={() => window.innerWidth < 1024 && onClose()}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'text-dark-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </NavLink>
          </div>
        </div>
      </aside>
    </>
  )
}

export { Sidebar }