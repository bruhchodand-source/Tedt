import { createContext, useState, useEffect } from 'react'
import { storage } from '@utils/helpers'

export const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark')
  const [accentColor, setAccentColor] = useState('blue')

  // Available accent colors
  const accentColors = {
    blue: {
      name: 'Electric Blue',
      primary: '#0078ff',
      secondary: '#4da9ff',
      dark: '#0054b3',
    },
    purple: {
      name: 'Neon Purple',
      primary: '#9028ff',
      secondary: '#b875ff',
      dark: '#641ab3',
    },
    green: {
      name: 'Emerald Green',
      primary: '#00e68a',
      secondary: '#4dffb8',
      dark: '#00804d',
    },
    cyan: {
      name: 'Soft Cyan',
      primary: '#00bcd4',
      secondary: '#4dcaff',
      dark: '#007686',
    },
  }

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = storage.get('theme')
    const savedAccent = storage.get('accentColor')

    if (savedTheme) {
      setTheme(savedTheme)
    }

    if (savedAccent) {
      setAccentColor(savedAccent)
    }
  }, [])

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement

    if (theme === 'dark') {
      root.classList.add('dark')
      root.classList.remove('light')
    } else {
      root.classList.add('light')
      root.classList.remove('dark')
    }

    // Save theme to localStorage
    storage.set('theme', theme)
  }, [theme])

  // Apply accent color to document
  useEffect(() => {
    const root = document.documentElement
    const color = accentColors[accentColor]

    if (color) {
      root.style.setProperty('--color-accent-primary', color.primary)
      root.style.setProperty('--color-accent-secondary', color.secondary)
      root.style.setProperty('--color-accent-dark', color.dark)
    }

    // Save accent color to localStorage
    storage.set('accentColor', accentColor)
  }, [accentColor])

  // Toggle theme
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'dark' ? 'light' : 'dark'))
  }

  // Change accent color
  const changeAccentColor = (color) => {
    if (accentColors[color]) {
      setAccentColor(color)
    }
  }

  const value = {
    theme,
    setTheme,
    toggleTheme,
    isDark: theme === 'dark',
    accentColor,
    accentColors,
    changeAccentColor,
    currentAccent: accentColors[accentColor],
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
