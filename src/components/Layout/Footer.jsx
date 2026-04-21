import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'

const Footer = () => {
  const { darkMode } = useTheme()
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={`border-t mt-auto ${
      darkMode 
        ? 'bg-[#080808] border-aura-border-dark' 
        : 'bg-[#f5f5f4] border-aura-border-light'
    } pt-20 pb-10`}>
      <div className="container mx-auto px-5 max-w-[1600px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="font-playfair text-4xl tracking-[8px] mb-5 text-aura-accent">AURA</div>
            <p className={`text-sm max-w-[300px] leading-relaxed ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>
              Redefining the sensory experience of coffee through experimental extraction and artisanal craft.
            </p>
          </div>
          
          <div>
            <h4 className="uppercase tracking-[3px] text-sm mb-6 text-aura-accent font-semibold">Navigate</h4>
            <Link to="/" className={`block text-sm mb-3 transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Philosophy</Link>
            <Link to="/menu" className={`block text-sm mb-3 transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>The Lab</Link>
            <Link to="/subscriptions" className={`block text-sm mb-3 transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Subscriptions</Link>
            <Link to="/bookings" className={`block text-sm mb-3 transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>My Bookings</Link>
            <Link to="/dashboard" className={`block text-sm mb-3 transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Analytics</Link>
          </div>
          
          <div>
            <h4 className="uppercase tracking-[3px] text-sm mb-6 text-aura-accent font-semibold">Social</h4>
            <a className={`block text-sm mb-3 cursor-pointer transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Instagram</a>
            <a className={`block text-sm mb-3 cursor-pointer transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Journal</a>
            <a className={`block text-sm mb-3 cursor-pointer transition-colors duration-300 hover:text-aura-accent ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Vimeo</a>
          </div>
          
          <div>
            <h4 className="uppercase tracking-[3px] text-sm mb-6 text-aura-accent font-semibold">Location</h4>
            <p className={`text-sm mb-3 leading-relaxed ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>
              122 S. Experimental Ave.<br />
              Arts District, LA 90013
            </p>
            <p className={`text-sm ${
              darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'
            }`}>Mon — Sun: 07:00 - 19:00</p>
          </div>
        </div>
        
        <div className={`border-t pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs uppercase tracking-[2px] ${
          darkMode ? 'border-aura-border-dark text-[#444]' : 'border-aura-border-light text-[#666]'
        }`}>
          <div>© 2026 AURA COLLECTIVE. ALL RIGHTS RESERVED.</div>
          <div 
            onClick={scrollToTop} 
            className="cursor-pointer hover:text-aura-accent transition-colors duration-300"
          >
            BACK TO TOP ↑
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer