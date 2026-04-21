import React, { createContext, useState, useContext, useEffect } from 'react'
import { products } from '../data/products'

const AppContext = createContext()

export const useApp = () => useContext(AppContext)

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])
  const [currentCategory, setCurrentCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [subscription, setSubscription] = useState({
    active: false,
    tier: null,
    startDate: null,
    bookingsUsed: 0,
    maxBookings: 0
  })
  const [bookings, setBookings] = useState([])
  const [selectedPayment, setSelectedPayment] = useState('visa')

  const areas = [
    { id: 'main', name: 'Main Hall', description: 'Main dining area with coffee bar view' },
    { id: 'mezzanine', name: 'Mezzanine', description: 'Upper level, quiet & intimate' },
    { id: 'private', name: 'Private Corner', description: 'Semi-private booth for groups' },
    { id: 'garden', name: 'Garden', description: 'Outdoor patio with greenery' }
  ]

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', 
    '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
  ]

  useEffect(() => {
    loadFromStorage()
  }, [])

  const loadFromStorage = () => {
    const saved = localStorage.getItem('aura-data')
    if (saved) {
      const data = JSON.parse(saved)
      setSubscription(data.subscription || subscription)
      setBookings(data.bookings || [])
    }
    const savedCart = localStorage.getItem('aura-cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    const savedWishlist = localStorage.getItem('aura-wishlist')
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist))
    }
  }

  const saveToStorage = () => {
    const data = { subscription, bookings }
    localStorage.setItem('aura-data', JSON.stringify(data))
    localStorage.setItem('aura-cart', JSON.stringify(cart))
    localStorage.setItem('aura-wishlist', JSON.stringify(wishlist))
  }

  useEffect(() => {
    saveToStorage()
  }, [cart, wishlist, subscription, bookings])

  const addToCart = (product) => {
    setCart([...cart, { ...product, cartId: Date.now() }])
  }

  const removeFromCart = (index) => {
    const newCart = [...cart]
    newCart.splice(index, 1)
    setCart(newCart)
  }

  const toggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId))
    } else {
      setWishlist([...wishlist, productId])
    }
  }

  const subscribe = (tier) => {
    const tiers = {
      silver: { maxBookings: 2, price: 49 },
      gold: { maxBookings: 5, price: 99 },
      platinum: { maxBookings: Infinity, price: 199 }
    }
    
    const selected = tiers[tier]
    setSubscription({
      active: true,
      tier: tier.charAt(0).toUpperCase() + tier.slice(1),
      startDate: new Date().toISOString(),
      bookingsUsed: 0,
      maxBookings: selected.maxBookings
    })
  }

  const unsubscribe = () => {
    setSubscription({
      active: false,
      tier: null,
      startDate: null,
      bookingsUsed: 0,
      maxBookings: 0
    })
  }

  const addBooking = (booking) => {
    setBookings([...bookings, booking])
    setSubscription({
      ...subscription,
      bookingsUsed: subscription.bookingsUsed + 1
    })
  }

  const cancelBooking = (bookingId) => {
    setBookings(bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' } : b
    ))
    setSubscription({
      ...subscription,
      bookingsUsed: subscription.bookingsUsed - 1
    })
  }

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0)
  }

  return (
    <AppContext.Provider value={{
      products,
      cart,
      setCart,
      wishlist,
      currentCategory,
      searchTerm,
      subscription,
      bookings,
      areas,
      timeSlots,
      selectedPayment,
      setCurrentCategory,
      setSearchTerm,
      addToCart,
      removeFromCart,
      toggleWishlist,
      subscribe,
      unsubscribe,
      addBooking,
      cancelBooking,
      getCartTotal,
      setSelectedPayment
    }}>
      {children}
    </AppContext.Provider>
  )
}