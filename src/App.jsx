import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@context/AuthContext'
import { ThemeProvider } from '@context/ThemeContext'
import { useAuth } from '@hooks/useAuth'
import { ROUTES } from '@constants/routes'

// Import public pages
import { Home, Login, ForgotPassword } from '@pages/public'

// Import shared pages
import { Profile, Settings } from '@pages/shared'

// Import dashboard layouts
import { DashboardLayout } from '@layouts'

// Import dashboard components
import {
  // Super Admin Dashboard
  SuperAdminOverview,
  SuperAdminSystemHealth,
  
  // Admin Dashboard
  AdminAcademicOverview,
  AdminStudentStats,
  AdminRecentActivity,
  
  // Teacher Dashboard
  TeacherClassOverview,
  TeacherAttendanceView,
  TeacherHomeworkView,
  TeacherExamsView,
  
  // Student Dashboard
  StudentTimetableView,
  StudentHomeworkList,
  StudentExamsResults,
  StudentStudyMaterials,
  
  // Parent Dashboard
  ParentChildOverview,
  ParentAttendanceTracking,
  ParentFeesStatus,
  ParentNotificationsPanel,
  
  // Accountant Dashboard
  AccountantFeeCollection,
  AccountantExpenseTracker,
  AccountantInvoiceGenerator,
  AccountantSalaryDisbursement,
  
  // Receptionist Dashboard
  ReceptionistInquiryForms,
  ReceptionistVisitorLog,
  ReceptionistAdmissionRequests
} from '@pages/dashboards'

// Home page component
const HomePage = () => <Home />

// Login page component
const LoginPage = () => <Login />

// Forgot Password page component
const ForgotPasswordPage = () => <ForgotPassword />

// Profile page component
const ProfilePage = () => (
  <DashboardLayout>
    <Profile />
  </DashboardLayout>
)

// Settings page component
const SettingsPage = () => (
  <DashboardLayout>
    <Settings />
  </DashboardLayout>
)

// Main Dashboard component with role-based routing
const DashboardPage = () => {
  const { user } = useAuth()

  if (!user) return <Navigate to={ROUTES.LOGIN} replace />

  const getDashboardComponent = () => {
    switch (user.role) {
      case 'super_admin':
        return <SuperAdminOverview />
      case 'admin':
        return <AdminAcademicOverview />
      case 'teacher':
        return <TeacherClassOverview />
      case 'student':
        return <StudentTimetableView />
      case 'parent':
        return <ParentChildOverview />
      case 'accountant':
        return <AccountantFeeCollection />
      case 'receptionist':
        return <ReceptionistInquiryForms />
      default:
        return <AdminAcademicOverview />
    }
  }

  return (
    <DashboardLayout>
      {getDashboardComponent()}
    </DashboardLayout>
  )
}

// Super Admin Dashboard Routes
const SuperAdminOverviewPage = () => (
  <DashboardLayout>
    <SuperAdminOverview />
  </DashboardLayout>
)

const SuperAdminSystemHealthPage = () => (
  <DashboardLayout>
    <SuperAdminSystemHealth />
  </DashboardLayout>
)

// Admin Dashboard Routes
const AdminAcademicOverviewPage = () => (
  <DashboardLayout>
    <AdminAcademicOverview />
  </DashboardLayout>
)

const AdminStudentStatsPage = () => (
  <DashboardLayout>
    <AdminStudentStats />
  </DashboardLayout>
)

const AdminRecentActivityPage = () => (
  <DashboardLayout>
    <AdminRecentActivity />
  </DashboardLayout>
)

// Teacher Dashboard Routes
const TeacherClassOverviewPage = () => (
  <DashboardLayout>
    <TeacherClassOverview />
  </DashboardLayout>
)

const TeacherAttendanceViewPage = () => (
  <DashboardLayout>
    <TeacherAttendanceView />
  </DashboardLayout>
)

const TeacherHomeworkViewPage = () => (
  <DashboardLayout>
    <TeacherHomeworkView />
  </DashboardLayout>
)

const TeacherExamsViewPage = () => (
  <DashboardLayout>
    <TeacherExamsView />
  </DashboardLayout>
)

// Student Dashboard Routes
const StudentTimetableViewPage = () => (
  <DashboardLayout>
    <StudentTimetableView />
  </DashboardLayout>
)

const StudentHomeworkListPage = () => (
  <DashboardLayout>
    <StudentHomeworkList />
  </DashboardLayout>
)

const StudentExamsResultsPage = () => (
  <DashboardLayout>
    <StudentExamsResults />
  </DashboardLayout>
)

const StudentStudyMaterialsPage = () => (
  <DashboardLayout>
    <StudentStudyMaterials />
  </DashboardLayout>
)

// Parent Dashboard Routes
const ParentChildOverviewPage = () => (
  <DashboardLayout>
    <ParentChildOverview />
  </DashboardLayout>
)

const ParentAttendanceTrackingPage = () => (
  <DashboardLayout>
    <ParentAttendanceTracking />
  </DashboardLayout>
)

const ParentFeesStatusPage = () => (
  <DashboardLayout>
    <ParentFeesStatus />
  </DashboardLayout>
)

const ParentNotificationsPanelPage = () => (
  <DashboardLayout>
    <ParentNotificationsPanel />
  </DashboardLayout>
)

// Accountant Dashboard Routes
const AccountantFeeCollectionPage = () => (
  <DashboardLayout>
    <AccountantFeeCollection />
  </DashboardLayout>
)

const AccountantExpenseTrackerPage = () => (
  <DashboardLayout>
    <AccountantExpenseTracker />
  </DashboardLayout>
)

const AccountantInvoiceGeneratorPage = () => (
  <DashboardLayout>
    <AccountantInvoiceGenerator />
  </DashboardLayout>
)

const AccountantSalaryDisbursementPage = () => (
  <DashboardLayout>
    <AccountantSalaryDisbursement />
  </DashboardLayout>
)

// Receptionist Dashboard Routes
const ReceptionistInquiryFormsPage = () => (
  <DashboardLayout>
    <ReceptionistInquiryForms />
  </DashboardLayout>
)

const ReceptionistVisitorLogPage = () => (
  <DashboardLayout>
    <ReceptionistVisitorLog />
  </DashboardLayout>
)

const ReceptionistAdmissionRequestsPage = () => (
  <DashboardLayout>
    <ReceptionistAdmissionRequests />
  </DashboardLayout>
)

const NotFoundPage = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gradient mb-4">404</h1>
      <p className="text-xl text-dark-300">Page Not Found</p>
    </div>
  </div>
)

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  return children
}

// Public Route Component (redirect to dashboard if already authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return children
}

// App Routes
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path={ROUTES.HOME}
        element={
          <PublicRoute>
            <HomePage />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.LOGIN}
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path={ROUTES.FORGOT_PASSWORD}
        element={
          <PublicRoute>
            <ForgotPasswordPage />
          </PublicRoute>
        }
      />

      {/* Protected Routes */}
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />

      {/* Super Admin Routes */}
      <Route
        path="/dashboard/system-overview"
        element={
          <ProtectedRoute>
            <SuperAdminOverviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/system-health"
        element={
          <ProtectedRoute>
            <SuperAdminSystemHealthPage />
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/dashboard/academic-overview"
        element={
          <ProtectedRoute>
            <AdminAcademicOverviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/student-stats"
        element={
          <ProtectedRoute>
            <AdminStudentStatsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/recent-activity"
        element={
          <ProtectedRoute>
            <AdminRecentActivityPage />
          </ProtectedRoute>
        }
      />

      {/* Teacher Routes */}
      <Route
        path="/dashboard/class-overview"
        element={
          <ProtectedRoute>
            <TeacherClassOverviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/attendance"
        element={
          <ProtectedRoute>
            <TeacherAttendanceViewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/homework"
        element={
          <ProtectedRoute>
            <TeacherHomeworkViewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/exams"
        element={
          <ProtectedRoute>
            <TeacherExamsViewPage />
          </ProtectedRoute>
        }
      />

      {/* Student Routes */}
      <Route
        path="/dashboard/timetable"
        element={
          <ProtectedRoute>
            <StudentTimetableViewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/homework"
        element={
          <ProtectedRoute>
            <StudentHomeworkListPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/exam-results"
        element={
          <ProtectedRoute>
            <StudentExamsResultsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/study-materials"
        element={
          <ProtectedRoute>
            <StudentStudyMaterialsPage />
          </ProtectedRoute>
        }
      />

      {/* Parent Routes */}
      <Route
        path="/dashboard/child-overview"
        element={
          <ProtectedRoute>
            <ParentChildOverviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/child-attendance"
        element={
          <ProtectedRoute>
            <ParentAttendanceTrackingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/fees-status"
        element={
          <ProtectedRoute>
            <ParentFeesStatusPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/notifications"
        element={
          <ProtectedRoute>
            <ParentNotificationsPanelPage />
          </ProtectedRoute>
        }
      />

      {/* Accountant Routes */}
      <Route
        path="/dashboard/fee-collection"
        element={
          <ProtectedRoute>
            <AccountantFeeCollectionPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/expenses"
        element={
          <ProtectedRoute>
            <AccountantExpenseTrackerPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/invoices"
        element={
          <ProtectedRoute>
            <AccountantInvoiceGeneratorPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/salaries"
        element={
          <ProtectedRoute>
            <AccountantSalaryDisbursementPage />
          </ProtectedRoute>
        }
      />

      {/* Receptionist Routes */}
      <Route
        path="/dashboard/inquiries"
        element={
          <ProtectedRoute>
            <ReceptionistInquiryFormsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/visitor-log"
        element={
          <ProtectedRoute>
            <ReceptionistVisitorLogPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/admissions"
        element={
          <ProtectedRoute>
            <ReceptionistAdmissionRequestsPage />
          </ProtectedRoute>
        }
      />

      {/* Shared Routes */}
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/settings"
        element={
          <ProtectedRoute>
            <SettingsPage />
          </ProtectedRoute>
        }
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="app">
            <AppRoutes />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App