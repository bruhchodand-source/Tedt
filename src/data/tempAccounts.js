import { ROLES } from '@constants/roles'

// Pre-defined login accounts for testing
export const TEMP_ACCOUNTS = [
  {
    id: 'user_1',
    email: 'superadmin@school.com',
    password: 'admin123',
    role: ROLES.SUPER_ADMIN,
    name: 'John Super',
    avatar: null,
    phone: '+1234567890',
    address: '123 Admin Street, City',
  },
  {
    id: 'user_2',
    email: 'admin@school.com',
    password: 'admin123',
    role: ROLES.ADMIN,
    name: 'Sarah Johnson',
    avatar: null,
    phone: '+1234567891',
    address: '456 Admin Avenue, City',
  },
  {
    id: 'user_3',
    email: 'teacher@school.com',
    password: 'teacher123',
    role: ROLES.TEACHER,
    name: 'Michael Brown',
    avatar: null,
    phone: '+1234567892',
    address: '789 Teacher Lane, City',
    employeeId: 'TCH001',
    department: 'Science',
    subjects: ['Physics', 'Chemistry'],
    qualification: 'M.Sc Physics',
    experience: 8,
  },
  {
    id: 'user_4',
    email: 'student@school.com',
    password: 'student123',
    role: ROLES.STUDENT,
    name: 'Emma Wilson',
    avatar: null,
    phone: '+1234567893',
    address: '321 Student Road, City',
    studentId: 'STU001',
    class: 'Grade 10-A',
    rollNumber: '101',
    dateOfBirth: '2008-05-15',
    parentId: 'user_5',
  },
  {
    id: 'user_5',
    email: 'parent@school.com',
    password: 'parent123',
    role: ROLES.PARENT,
    name: 'Robert Wilson',
    avatar: null,
    phone: '+1234567894',
    address: '321 Student Road, City',
    children: ['user_4'],
    occupation: 'Business Owner',
  },
  {
    id: 'user_6',
    email: 'accountant@school.com',
    password: 'accountant123',
    role: ROLES.ACCOUNTANT,
    name: 'Lisa Anderson',
    avatar: null,
    phone: '+1234567895',
    address: '555 Finance Street, City',
    employeeId: 'ACC001',
    department: 'Finance',
    qualification: 'MBA Finance',
  },
  {
    id: 'user_7',
    email: 'receptionist@school.com',
    password: 'reception123',
    role: ROLES.RECEPTIONIST,
    name: 'Maria Garcia',
    avatar: null,
    phone: '+1234567896',
    address: '777 Reception Blvd, City',
    employeeId: 'REC001',
    department: 'Front Desk',
  },
]

// Helper function to find user by email and password
export const findUser = (email, password) => {
  return TEMP_ACCOUNTS.find(
    account => account.email === email && account.password === password
  )
}

// Helper function to get user by id
export const getUserById = (id) => {
  return TEMP_ACCOUNTS.find(account => account.id === id)
}
