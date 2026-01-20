// Application Routes
export const ROUTES = {
  // Public Routes
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  
  // Dashboard Routes
  DASHBOARD: '/dashboard',
  
  // Admin Routes
  ADMIN: {
    ROOT: '/admin',
    USERS: '/admin/users',
    ROLES: '/admin/roles',
    SETTINGS: '/admin/settings',
    SCHOOLS: '/admin/schools',
  },
  
  // Academic Routes
  ACADEMIC: {
    ROOT: '/academic',
    CLASSES: '/academic/classes',
    SUBJECTS: '/academic/subjects',
    CURRICULUM: '/academic/curriculum',
    TIMETABLE: '/academic/timetable',
    EXAMS: '/academic/exams',
    RESULTS: '/academic/results',
  },
  
  // Student Routes
  STUDENTS: {
    ROOT: '/students',
    LIST: '/students/list',
    PROFILE: '/students/profile/:id',
    ADMISSION: '/students/admission',
    PROMOTION: '/students/promotion',
    ATTENDANCE: '/students/attendance',
    GRADES: '/students/grades',
  },
  
  // Teacher Routes
  TEACHERS: {
    ROOT: '/teachers',
    LIST: '/teachers/list',
    PROFILE: '/teachers/profile/:id',
    SCHEDULE: '/teachers/schedule',
    ASSIGNMENTS: '/teachers/assignments',
  },
  
  // Attendance Routes
  ATTENDANCE: {
    ROOT: '/attendance',
    MARK: '/attendance/mark',
    REPORT: '/attendance/report',
    HISTORY: '/attendance/history',
  },
  
  // Financial Routes
  FINANCIAL: {
    ROOT: '/financial',
    FEES: '/financial/fees',
    PAYMENTS: '/financial/payments',
    EXPENSES: '/financial/expenses',
    PAYROLL: '/financial/payroll',
    REPORTS: '/financial/reports',
  },
  
  // Communication Routes
  COMMUNICATION: {
    ROOT: '/communication',
    ANNOUNCEMENTS: '/communication/announcements',
    MESSAGES: '/communication/messages',
    NOTIFICATIONS: '/communication/notifications',
    EVENTS: '/communication/events',
  },
  
  // Library Routes
  LIBRARY: {
    ROOT: '/library',
    BOOKS: '/library/books',
    ISSUE: '/library/issue',
    RETURN: '/library/return',
    MEMBERS: '/library/members',
  },
  
  // Transport Routes
  TRANSPORT: {
    ROOT: '/transport',
    ROUTES: '/transport/routes',
    VEHICLES: '/transport/vehicles',
    DRIVERS: '/transport/drivers',
    TRACKING: '/transport/tracking',
  },
  
  // Hostel Routes
  HOSTEL: {
    ROOT: '/hostel',
    ROOMS: '/hostel/rooms',
    ALLOCATION: '/hostel/allocation',
    VISITORS: '/hostel/visitors',
  },
  
  // Reports Routes
  REPORTS: {
    ROOT: '/reports',
    ACADEMIC: '/reports/academic',
    FINANCIAL: '/reports/financial',
    ATTENDANCE: '/reports/attendance',
    CUSTOM: '/reports/custom',
  },
  
  // Profile Routes
  PROFILE: {
    ROOT: '/profile',
    EDIT: '/profile/edit',
    SETTINGS: '/profile/settings',
    SECURITY: '/profile/security',
  },
  
  // Settings Routes
  SETTINGS: {
    ROOT: '/settings',
    GENERAL: '/settings/general',
    APPEARANCE: '/settings/appearance',
    NOTIFICATIONS: '/settings/notifications',
    SECURITY: '/settings/security',
  },
  
  // Error Routes
  NOT_FOUND: '/404',
  UNAUTHORIZED: '/401',
  SERVER_ERROR: '/500',
}

// Breadcrumb labels for routes
export const ROUTE_LABELS = {
  [ROUTES.HOME]: 'Home',
  [ROUTES.LOGIN]: 'Login',
  [ROUTES.DASHBOARD]: 'Dashboard',
  [ROUTES.ADMIN.USERS]: 'Users',
  [ROUTES.ADMIN.ROLES]: 'Roles',
  [ROUTES.ADMIN.SETTINGS]: 'Settings',
  [ROUTES.STUDENTS.LIST]: 'Students',
  [ROUTES.TEACHERS.LIST]: 'Teachers',
  [ROUTES.ATTENDANCE.ROOT]: 'Attendance',
  [ROUTES.FINANCIAL.ROOT]: 'Financial',
  [ROUTES.COMMUNICATION.ROOT]: 'Communication',
  [ROUTES.LIBRARY.ROOT]: 'Library',
  [ROUTES.TRANSPORT.ROOT]: 'Transport',
  [ROUTES.REPORTS.ROOT]: 'Reports',
}

// Navigation menu items
export const MENU_ITEMS = [
  {
    label: 'Dashboard',
    path: ROUTES.DASHBOARD,
    icon: 'LayoutDashboard',
    roles: ['all'],
  },
  {
    label: 'Academic',
    path: ROUTES.ACADEMIC.ROOT,
    icon: 'BookOpen',
    roles: ['super_admin', 'admin', 'teacher'],
    subItems: [
      { label: 'Classes', path: ROUTES.ACADEMIC.CLASSES },
      { label: 'Subjects', path: ROUTES.ACADEMIC.SUBJECTS },
      { label: 'Timetable', path: ROUTES.ACADEMIC.TIMETABLE },
      { label: 'Exams', path: ROUTES.ACADEMIC.EXAMS },
    ],
  },
  {
    label: 'Students',
    path: ROUTES.STUDENTS.ROOT,
    icon: 'Users',
    roles: ['super_admin', 'admin', 'teacher'],
    subItems: [
      { label: 'All Students', path: ROUTES.STUDENTS.LIST },
      { label: 'Admission', path: ROUTES.STUDENTS.ADMISSION },
      { label: 'Attendance', path: ROUTES.STUDENTS.ATTENDANCE },
      { label: 'Grades', path: ROUTES.STUDENTS.GRADES },
    ],
  },
  {
    label: 'Teachers',
    path: ROUTES.TEACHERS.ROOT,
    icon: 'GraduationCap',
    roles: ['super_admin', 'admin'],
    subItems: [
      { label: 'All Teachers', path: ROUTES.TEACHERS.LIST },
      { label: 'Schedule', path: ROUTES.TEACHERS.SCHEDULE },
      { label: 'Assignments', path: ROUTES.TEACHERS.ASSIGNMENTS },
    ],
  },
  {
    label: 'Attendance',
    path: ROUTES.ATTENDANCE.ROOT,
    icon: 'Calendar',
    roles: ['super_admin', 'admin', 'teacher'],
    subItems: [
      { label: 'Mark Attendance', path: ROUTES.ATTENDANCE.MARK },
      { label: 'Report', path: ROUTES.ATTENDANCE.REPORT },
      { label: 'History', path: ROUTES.ATTENDANCE.HISTORY },
    ],
  },
  {
    label: 'Financial',
    path: ROUTES.FINANCIAL.ROOT,
    icon: 'DollarSign',
    roles: ['super_admin', 'admin', 'accountant'],
    subItems: [
      { label: 'Fees', path: ROUTES.FINANCIAL.FEES },
      { label: 'Payments', path: ROUTES.FINANCIAL.PAYMENTS },
      { label: 'Expenses', path: ROUTES.FINANCIAL.EXPENSES },
      { label: 'Payroll', path: ROUTES.FINANCIAL.PAYROLL },
    ],
  },
  {
    label: 'Communication',
    path: ROUTES.COMMUNICATION.ROOT,
    icon: 'MessageSquare',
    roles: ['all'],
    subItems: [
      { label: 'Announcements', path: ROUTES.COMMUNICATION.ANNOUNCEMENTS },
      { label: 'Messages', path: ROUTES.COMMUNICATION.MESSAGES },
      { label: 'Events', path: ROUTES.COMMUNICATION.EVENTS },
    ],
  },
  {
    label: 'Library',
    path: ROUTES.LIBRARY.ROOT,
    icon: 'Library',
    roles: ['super_admin', 'admin', 'teacher', 'student'],
  },
  {
    label: 'Transport',
    path: ROUTES.TRANSPORT.ROOT,
    icon: 'Bus',
    roles: ['super_admin', 'admin'],
  },
  {
    label: 'Reports',
    path: ROUTES.REPORTS.ROOT,
    icon: 'FileText',
    roles: ['super_admin', 'admin', 'teacher', 'accountant'],
  },
]
