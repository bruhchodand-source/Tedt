# Advanced School Management System

Ultra-Modern Multi-Page Modular EdTech SaaS UI

## 🚀 Tech Stack

- **React 18+** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **React Router v6+** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Context API** - State management

## 🎨 Design System

- **Glassmorphism** - Modern glass-like UI effects
- **Soft Neumorphism** - Subtle 3D depth
- **3D Floating Effects** - Interactive animations
- **Dark Mode First** - Optimized for dark theme with light mode support

### Accent Colors
- Electric Blue (#0078ff)
- Neon Purple (#9028ff)
- Emerald Green (#00e68a)
- Soft Cyan (#00bcd4)

## 📁 Project Structure

```
├── public/                 # Static files
├── src/
│   ├── assets/            # Images, icons, static assets
│   ├── components/        # Reusable UI components
│   ├── constants/         # Constants (roles, routes)
│   ├── context/           # React Context providers
│   ├── data/              # Mock data and temp accounts
│   ├── hooks/             # Custom React hooks
│   ├── layouts/           # Layout components
│   ├── pages/             # Page components
│   ├── styles/            # Global styles and design tokens
│   ├── utils/             # Utility functions
│   ├── App.jsx            # Main App component
│   └── main.jsx           # Entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
└── postcss.config.js      # PostCSS configuration
```

## 🔐 Demo Accounts

### Super Admin
- **Email:** superadmin@school.com
- **Password:** admin123

### Admin
- **Email:** admin@school.com
- **Password:** admin123

### Teacher
- **Email:** teacher@school.com
- **Password:** teacher123

### Student
- **Email:** student@school.com
- **Password:** student123

### Parent
- **Email:** parent@school.com
- **Password:** parent123

### Accountant
- **Email:** accountant@school.com
- **Password:** accountant123

### Receptionist
- **Email:** receptionist@school.com
- **Password:** reception123

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📋 Features (Planned)

### Phase 1 - Foundation ✅
- [x] Project setup with Vite + React
- [x] Tailwind CSS configuration
- [x] Design system (CSS variables, animations)
- [x] Context providers (Auth, Theme)
- [x] Mock data structure
- [x] Route configuration
- [x] Basic folder structure

### Phase 2 - Core Pages (Next)
- [ ] Home/Landing page
- [ ] Login/Authentication page
- [ ] Dashboard page
- [ ] Layout components

### Phase 3 - Academic Module
- [ ] Student management
- [ ] Teacher management
- [ ] Class management
- [ ] Subject management
- [ ] Timetable

### Phase 4 - Attendance & Grades
- [ ] Attendance tracking
- [ ] Grade management
- [ ] Report cards
- [ ] Performance analytics

### Phase 5 - Financial Module
- [ ] Fee management
- [ ] Payment processing
- [ ] Expense tracking
- [ ] Financial reports

### Phase 6 - Communication
- [ ] Announcements
- [ ] Messaging system
- [ ] Event management
- [ ] Notifications

### Phase 7 - Additional Modules
- [ ] Library management
- [ ] Transport management
- [ ] Hostel management
- [ ] Reports & Analytics

## 🎯 User Roles & Permissions

- **Super Admin:** Full system access
- **Admin:** School management, user management
- **Teacher:** Class management, attendance, grades
- **Student:** View own data, assignments, grades
- **Parent:** View child's data and progress
- **Accountant:** Financial management
- **Receptionist:** Front desk operations

## 🎨 Design Philosophy

This project follows modern UI/UX principles:

- **Glassmorphism:** Frosted glass effects with backdrop blur
- **Neumorphism:** Soft, subtle 3D effects
- **Micro-interactions:** Smooth animations and transitions
- **Responsive Design:** Mobile-first approach
- **Accessibility:** WCAG compliant components
- **Performance:** Optimized for fast loading

## 📝 Development Guidelines

1. **Component Structure:** Keep components small and focused
2. **Naming Convention:** Use PascalCase for components, camelCase for functions
3. **CSS:** Use Tailwind utilities first, custom CSS only when needed
4. **State Management:** Context API for global state, local state for component-specific
5. **Code Quality:** Follow ESLint rules, write clean and readable code

## 🔄 Backend Integration

The project is designed to be backend-ready:

- Mock data can be easily swapped with API calls
- Centralized data fetching in context providers
- Consistent data structure matching typical API responses
- Error handling structure in place

## 📄 License

This project is for educational purposes.

## 👥 Contributors

- Development Team

---

Built with ❤️ using React + Vite + Tailwind CSS
