import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'

const Navbar = ({ toggleCart }) => {
  const [scrolled, setScrolled] = useState(false)
  const { cart, subscription } = useApp()
  const { darkMode, toggleTheme } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const cartItemCount = cart.length

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? darkMode 
          ? 'bg-[#0a0a0a]/95 backdrop-blur-xl py-4 border-b border-[rgba(255,255,255,0.08)] shadow-lg' 
          : 'bg-white/95 backdrop-blur-xl py-4 border-b border-[rgba(0,0,0,0.06)] shadow-lg'
        : 'py-8'
    }`}>
      <div className="container mx-auto px-5 max-w-[1600px] flex items-center justify-between">
        <div 
          className="font-playfair text-3xl tracking-[5px] cursor-pointer transition-colors duration-300 hover:text-aura-accent"
          onClick={() => navigate('/')}
        >
          AURA
        </div>
        
        <div className="flex items-center gap-8">
          <Link to="/menu" className="nav-link">
            The Lab
          </Link>
          <Link to="/subscriptions" className="nav-link">
            Subscribe
          </Link>
          <Link to="/bookings" className="nav-link">
            My Bookings
          </Link>
          <Link to="/dashboard" className="nav-link">
            Analytics
          </Link>
          <button 
            onClick={toggleCart}
            className="nav-link flex items-center gap-2"
          >
            Bag 
            <span className="relative">
              ({cartItemCount})
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-2 w-2 h-2 bg-aura-accent rounded-full animate-pulse"></span>
              )}
            </span>
          </button>
          
          {subscription.active && (
            <span className="inline-block px-4 py-1 bg-aura-accent/20 border border-aura-accent text-aura-accent rounded-full text-xs tracking-[1px] font-semibold">
              {subscription.tier} • {subscription.maxBookings === Infinity ? '∞' : subscription.maxBookings - subscription.bookingsUsed} left
            </span>
          )}
          
          <button 
            onClick={toggleTheme}
            className="theme-toggle"
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar