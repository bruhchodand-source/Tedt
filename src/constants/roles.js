// User Roles Constants
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  PARENT: 'parent',
  ACCOUNTANT: 'accountant',
  RECEPTIONIST: 'receptionist',
}

// Role Permissions
export const PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: [
    'manage_users',
    'manage_roles',
    'manage_settings',
    'manage_school',
    'view_all_data',
    'manage_financial',
    'manage_academic',
    'manage_attendance',
    'generate_reports',
    'manage_communications',
  ],
  [ROLES.ADMIN]: [
    'manage_users',
    'manage_school',
    'view_all_data',
    'manage_academic',
    'manage_attendance',
    'generate_reports',
    'manage_communications',
  ],
  [ROLES.TEACHER]: [
    'view_students',
    'manage_attendance',
    'manage_grades',
    'view_class_schedule',
    'upload_assignments',
    'communicate_students',
    'view_own_schedule',
  ],
  [ROLES.STUDENT]: [
    'view_own_data',
    'view_grades',
    'view_attendance',
    'view_schedule',
    'submit_assignments',
    'view_announcements',
  ],
  [ROLES.PARENT]: [
    'view_child_data',
    'view_child_grades',
    'view_child_attendance',
    'communicate_teacher',
    'view_announcements',
  ],
  [ROLES.ACCOUNTANT]: [
    'manage_financial',
    'view_fees',
    'generate_financial_reports',
    'manage_payroll',
  ],
  [ROLES.RECEPTIONIST]: [
    'manage_visitors',
    'view_students',
    'view_teachers',
    'manage_front_desk',
  ],
}

// Role Display Names
export const ROLE_LABELS = {
  [ROLES.SUPER_ADMIN]: 'Super Administrator',
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.TEACHER]: 'Teacher',
  [ROLES.STUDENT]: 'Student',
  [ROLES.PARENT]: 'Parent',
  [ROLES.ACCOUNTANT]: 'Accountant',
  [ROLES.RECEPTIONIST]: 'Receptionist',
}

// Role Colors (for badges/UI)
export const ROLE_COLORS = {
  [ROLES.SUPER_ADMIN]: 'text-purple-400 bg-purple-500/20 border-purple-500/30',
  [ROLES.ADMIN]: 'text-blue-400 bg-blue-500/20 border-blue-500/30',
  [ROLES.TEACHER]: 'text-cyan-400 bg-cyan-500/20 border-cyan-500/30',
  [ROLES.STUDENT]: 'text-green-400 bg-green-500/20 border-green-500/30',
  [ROLES.PARENT]: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30',
  [ROLES.ACCOUNTANT]: 'text-orange-400 bg-orange-500/20 border-orange-500/30',
  [ROLES.RECEPTIONIST]: 'text-pink-400 bg-pink-500/20 border-pink-500/30',
}

// Check if user has permission
export const hasPermission = (userRole, permission) => {
  const rolePermissions = PERMISSIONS[userRole] || []
  return rolePermissions.includes(permission)
}

// Check if user has any of the permissions
export const hasAnyPermission = (userRole, permissions) => {
  return permissions.some(permission => hasPermission(userRole, permission))
}

// Check if user has all permissions
export const hasAllPermissions = (userRole, permissions) => {
  return permissions.every(permission => hasPermission(userRole, permission))
}
