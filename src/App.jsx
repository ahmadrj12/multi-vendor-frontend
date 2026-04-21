import React, { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout/Layout'
import Loader from './components/Common/Loader'
import CartPanel from './components/Common/CartPanel'
import PaymentModal from './components/Common/PaymentModal'
import Home from './pages/Home'
import Menu from './pages/Menu'
import ProductPage from './pages/ProductPage'
import Subscriptions from './pages/Subscriptions'
import Bookings from './pages/Bookings'
import Dashboard from './pages/Dashboard'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [paymentOpen, setPaymentOpen] = useState(false)
  const location = useLocation()
  
  const toggleCart = () => setCartOpen(!cartOpen)
  
  // Force reveal elements after route change
  useEffect(() => {
    const timer = setTimeout(() => {
      // Force all data-reveal elements to be visible
      const elements = document.querySelectorAll('[data-reveal]')
      elements.forEach(el => {
        el.classList.add('revealed')
      })
    }, 200)
    
    return () => clearTimeout(timer)
  }, [location.pathname])
  
  return (
    <ThemeProvider>
      <AppProvider>
        <Loader />
        <Layout toggleCart={toggleCart}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/subscriptions" element={<Subscriptions />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </Layout>
        <CartPanel 
          isOpen={cartOpen} 
          onClose={() => setCartOpen(false)} 
          onCheckout={() => {
            setCartOpen(false)
            setPaymentOpen(true)
          }}
        />
        <PaymentModal 
          isOpen={paymentOpen} 
          onClose={() => setPaymentOpen(false)}
          onSuccess={() => setPaymentOpen(false)}
        />
      </AppProvider>
    </ThemeProvider>
  )
}

export default App