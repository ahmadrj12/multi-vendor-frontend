import React, { createContext, useState, useContext, useEffect } from 'react'

const ThemeContext = createContext()

export const useTheme = () => useContext(ThemeContext)

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(true)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('aura-theme')
    if (savedTheme === 'light') {
      setDarkMode(false)
      document.body.classList.add('light')
      document.body.classList.remove('dark')
    } else {
      setDarkMode(true)
      document.body.classList.add('dark')
      document.body.classList.remove('light')
    }
  }, [])

  const toggleTheme = async () => {
    setIsTransitioning(true)
    
    // Add transition class for smooth animation
    document.body.style.transition = 'background-color 0.4s cubic-bezier(0.4, 0, 0.2, 1), color 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
    
    // Small delay for dramatic effect
    await new Promise(resolve => setTimeout(resolve, 100))
    
    const newDarkMode = !darkMode
    setDarkMode(newDarkMode)
    
    if (newDarkMode) {
      document.body.classList.add('dark')
      document.body.classList.remove('light')
      localStorage.setItem('aura-theme', 'dark')
    } else {
      document.body.classList.add('light')
      document.body.classList.remove('dark')
      localStorage.setItem('aura-theme', 'light')
    }
    
    // Remove transition class after animation
    setTimeout(() => {
      setIsTransitioning(false)
    }, 400)
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  )
}