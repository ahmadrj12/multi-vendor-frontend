import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ChatBot from '../Common/ChatBot'

const Layout = ({ children, toggleCart }) => {
  const location = useLocation()

  useEffect(() => {
    // Reset scroll position
    window.scrollTo(0, 0)
    
    // Simple scroll reveal without complex observers
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('[data-reveal]')
      elements.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('revealed')
        }, i * 50)
      })
    }, 100)
    
    return () => clearTimeout(timer)
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar toggleCart={toggleCart} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <ChatBot />
    </div>
  )
}

export default Layout