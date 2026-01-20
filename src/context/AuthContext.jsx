import { createContext, useState, useEffect } from 'react'
import { findUser } from '@data/tempAccounts'
import { storage } from '@utils/helpers'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = storage.get('authUser')
    if (savedUser) {
      setUser(savedUser)
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  // Login function
  const login = async (email, password) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Find user from temp accounts
      const foundUser = findUser(email, password)

      if (!foundUser) {
        throw new Error('Invalid email or password')
      }

      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = foundUser
      
      setUser(userWithoutPassword)
      setIsAuthenticated(true)
      
      // Save to localStorage
      storage.set('authUser', userWithoutPassword)

      return { success: true, user: userWithoutPassword }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  // Logout function
  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    storage.remove('authUser')
  }

  // Update user profile
  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    storage.set('authUser', updatedUser)
  }

  // Check if user has specific role
  const hasRole = (role) => {
    if (!user) return false
    if (Array.isArray(role)) {
      return role.includes(user.role)
    }
    return user.role === role
  }

  // Check if user has permission
  const hasPermission = (permission) => {
    // This can be expanded based on role permissions
    if (!user) return false
    
    // Super admin has all permissions
    if (user.role === 'super_admin') return true
    
    // Add more permission logic as needed
    return false
  }

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    logout,
    updateProfile,
    hasRole,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
