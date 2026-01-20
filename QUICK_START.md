# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Visit: http://localhost:3000

### 3. Login with Test Account
Use any of these accounts to test:

**Super Admin:**
- Email: `superadmin@school.com`
- Password: `admin123`

**Teacher:**
- Email: `teacher@school.com`
- Password: `teacher123`

**Student:**
- Email: `student@school.com`
- Password: `student123`

## 📁 Important Files

### Configuration
- `vite.config.js` - Build configuration
- `tailwind.config.js` - Design tokens
- `src/styles/` - Design system CSS

### Context & State
- `src/context/AuthContext.jsx` - Authentication
- `src/context/ThemeContext.jsx` - Theme management

### Data
- `src/data/mockData.js` - Mock database
- `src/data/tempAccounts.js` - Test accounts

### Routes & Permissions
- `src/constants/routes.js` - All routes
- `src/constants/roles.js` - User roles & permissions

### Utilities
- `src/utils/helpers.js` - Helper functions

## 🎨 Using the Design System

### Glass Card
```jsx
<div className="glass-card rounded-2xl p-6">
  Your content
</div>
```

### Button Variants
```jsx
<button className="btn-primary">Primary</button>
<button className="btn-secondary">Secondary</button>
<button className="btn-glass">Glass</button>
```

### Animations
```jsx
<div className="float-animation">Floating</div>
<div className="glow-animate-blue">Glowing</div>
<div className="hover-lift">Lift on hover</div>
```

### Text Gradient
```jsx
<h1 className="text-gradient">Gradient Text</h1>
```

## 🔐 Authentication

### Using Auth Hook
```jsx
import { useAuth } from '@hooks/useAuth'

function MyComponent() {
  const { user, login, logout, isAuthenticated } = useAuth()
  
  // Login
  await login('email@school.com', 'password')
  
  // Check role
  if (user?.role === 'admin') {
    // Admin only code
  }
  
  return <div>Welcome {user?.name}</div>
}
```

## 🎨 Theme Management

### Using Theme Hook
```jsx
import { useTheme } from '@hooks/useTheme'

function ThemeToggle() {
  const { theme, toggleTheme, changeAccentColor } = useTheme()
  
  return (
    <>
      <button onClick={toggleTheme}>
        Toggle {theme === 'dark' ? 'Light' : 'Dark'}
      </button>
      
      <button onClick={() => changeAccentColor('purple')}>
        Purple Theme
      </button>
    </>
  )
}
```

## 📊 Mock Data

### Access Mock Data
```jsx
import { STUDENTS, TEACHERS, CLASSES } from '@data/mockData'

// Use in your components
const studentList = STUDENTS.map(student => (
  <div key={student.id}>{student.name}</div>
))
```

## 🛣️ Adding New Routes

### 1. Define Route
```javascript
// src/constants/routes.js
export const ROUTES = {
  MY_PAGE: '/my-page',
}
```

### 2. Create Page Component
```jsx
// src/pages/MyPage/MyPage.jsx
function MyPage() {
  return <div>My Page Content</div>
}
```

### 3. Add to Router
```jsx
// src/App.jsx
<Route path={ROUTES.MY_PAGE} element={<MyPage />} />
```

## 🎯 Protected Routes

### Create Protected Route
```jsx
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminPage />
    </ProtectedRoute>
  }
/>
```

## 📦 Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

### Preview Production Build
```bash
npm run preview
```

## 🎨 Color Reference

### Primary Colors (use in Tailwind)
- `bg-primary-500` - Electric Blue
- `bg-secondary-500` - Neon Purple
- `bg-accent-500` - Emerald Green
- `bg-info-500` - Soft Cyan

### Glow Effects
- `glow-blue` - Blue glow shadow
- `glow-purple` - Purple glow shadow
- `glow-green` - Green glow shadow
- `glow-cyan` - Cyan glow shadow

### Text Colors
- `text-dark-50` - Lightest (primary text)
- `text-dark-300` - Medium light (secondary)
- `text-dark-500` - Medium (muted)

## 🔧 Utility Functions

### Format Date
```jsx
import { formatDate } from '@utils/helpers'

formatDate(new Date(), 'long')  // "January 15, 2024"
formatDate(new Date(), 'short') // "Jan 15, 2024"
```

### Format Currency
```jsx
import { formatCurrency } from '@utils/helpers'

formatCurrency(1234.56) // "$1,234.56"
```

### Calculate Grade
```jsx
import { calculateGrade } from '@utils/helpers'

const { grade, color } = calculateGrade(85, 100)
// grade: "A", color: "text-green-400"
```

## 📝 Component Structure

```jsx
import { useState } from 'react'
import { useAuth } from '@hooks/useAuth'
import { formatDate } from '@utils/helpers'

function MyComponent() {
  const [data, setData] = useState(null)
  const { user } = useAuth()
  
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-gradient mb-4">
        Hello {user?.name}
      </h2>
      
      <button className="btn-primary">
        Click Me
      </button>
    </div>
  )
}

export default MyComponent
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- --port 3001
```

### Clear Cache
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Build Errors
```bash
# Clear dist folder
rm -rf dist
npm run build
```

## 📚 More Information

- **Full Documentation:** See `README.md`
- **Architecture Details:** See `ARCHITECTURE.md`
- **Phase 1 Summary:** See `PHASE_1_COMPLETE.md`

## 💡 Tips

1. **Use Path Aliases:** Import with `@components`, `@utils`, etc.
2. **Tailwind First:** Use utility classes before custom CSS
3. **Component Size:** Keep components small and focused
4. **Mock Data:** Easy to swap with real API later
5. **Theme Variables:** Use CSS variables for dynamic values

## 🎯 Common Patterns

### Card with Header
```jsx
<div className="glass-card rounded-2xl p-6">
  <div className="flex items-center justify-between mb-6">
    <h3 className="text-xl font-bold">Title</h3>
    <button className="btn-primary">Action</button>
  </div>
  <div className="content">
    {/* Your content */}
  </div>
</div>
```

### Badge
```jsx
<span className="badge-primary">Active</span>
<span className="badge-success">Completed</span>
```

### Avatar with Initials
```jsx
import { getInitials, getAvatarColor } from '@utils/helpers'

<div className={`w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br ${getAvatarColor(name)}`}>
  <span className="text-white font-semibold">
    {getInitials(name)}
  </span>
</div>
```

---

**Happy Coding! 🚀**

For questions or issues, refer to the full documentation in `README.md`.
