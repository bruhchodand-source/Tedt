/**
 * Dashboards Module - Placeholder Structure
 *
 * This module will contain all role-based dashboards:
 * - SuperAdminDashboard
 * - AdminDashboard
 * - TeacherDashboard
 * - StudentDashboard
 * - ParentDashboard
 * - AccountantDashboard
 * - ReceptionistDashboard
 *
 * Each dashboard will be organized as:
 * dashboards/[RoleName]/
 *   ├── Overview.jsx
 *   ├── [Feature].jsx
 *   └── index.jsx
 */

import { ROLES } from '@constants/roles'

// Placeholder exports - to be implemented in Phase 2+
export const SuperAdminDashboard = () => null
export const AdminDashboard = () => null
export const TeacherDashboard = () => null
export const StudentDashboard = () => null
export const ParentDashboard = () => null
export const AccountantDashboard = () => null
export const ReceptionistDashboard = () => null

// Dashboard metadata
export const DASHBOARD_CONFIG = {
  [ROLES.SUPER_ADMIN]: {
    path: '/dashboard/super-admin',
    label: 'Super Admin Dashboard',
    icon: 'UserCog',
    color: 'purple',
  },
  [ROLES.ADMIN]: {
    path: '/dashboard/admin',
    label: 'Admin Dashboard',
    icon: 'Briefcase',
    color: 'blue',
  },
  [ROLES.TEACHER]: {
    path: '/dashboard/teacher',
    label: 'Teacher Dashboard',
    icon: 'GraduationCap',
    color: 'cyan',
  },
  [ROLES.STUDENT]: {
    path: '/dashboard/student',
    label: 'Student Portal',
    icon: 'Users',
    color: 'green',
  },
  [ROLES.PARENT]: {
    path: '/dashboard/parent',
    label: 'Parent Portal',
    icon: 'User',
    color: 'yellow',
  },
  [ROLES.ACCOUNTANT]: {
    path: '/dashboard/accountant',
    label: 'Finance Dashboard',
    icon: 'CreditCard',
    color: 'orange',
  },
  [ROLES.RECEPTIONIST]: {
    path: '/dashboard/receptionist',
    label: 'Front Desk Dashboard',
    icon: 'Headphones',
    color: 'pink',
  },
}
