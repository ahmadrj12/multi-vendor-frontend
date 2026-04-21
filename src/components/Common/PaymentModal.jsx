import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'

const PaymentModal = ({ isOpen, onClose, onSuccess }) => {
  const { selectedPayment, setSelectedPayment, getCartTotal, cart, setCart, addBooking, subscription, areas } = useApp()
  const [processing, setProcessing] = useState(false)
  
  if (!isOpen) return null
  
  const paymentMethods = [
    { id: 'visa', icon: '💳', name: '···· 4242', label: 'VISA' },
    { id: 'paypal', icon: '🅿️', name: 'PayPal', label: 'dummy' },
    { id: 'crypto', icon: '₿', name: 'Ethereum · USDC', label: 'mock' }
  ]
  
  const handlePayment = async () => {
    setProcessing(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Create a dummy booking from cart items
    if (cart.length > 0 && subscription.active) {
      const dummyBooking = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        partySize: Math.floor(Math.random() * 4) + 1,
        areaId: areas[Math.floor(Math.random() * areas.length)].id,
        areaName: areas[Math.floor(Math.random() * areas.length)].name,
        specialRequests: 'Dummy booking from online order',
        orders: cart.map(item => ({ ...item, quantity: 1 })),
        total: getCartTotal(),
        status: 'confirmed',
        createdAt: new Date().toISOString()
      }
      
      addBooking(dummyBooking)
      alert(`✨ DUMMY PAYMENT SUCCESSFUL (via ${selectedPayment})!\n\nA confirmation booking has been created for your order.\nBooking ID: #${dummyBooking.id}\nTotal: $${dummyBooking.total.toFixed(2)}`)
    } else {
      alert(`✨ DUMMY PAYMENT SUCCESSFUL (via ${selectedPayment}) — thank you for testing!\n(no real transaction occurred)`)
    }
    
    setCart([])
    setProcessing(false)
    onSuccess()
  }
  
  return (
    <>
      <div className="fixed inset-0 bg-black/85 z-[1500] backdrop-blur-md transition-all duration-300" onClick={onClose} />
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-aura-surface-dark border-2 border-aura-accent p-12 z-[3000] w-[90%] max-w-[460px] shadow-2xl rounded-lg animate-in zoom-in duration-300">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-8 text-2xl text-aura-text-dim-dark hover:text-aura-accent transition-all duration-300 hover:rotate-90"
        >
          &times;
        </button>
        
        <h2 className="font-playfair text-4xl italic mb-5">dummy checkout</h2>
        <p className="text-aura-text-dim-dark text-xs uppercase tracking-[1px] mb-8">
          select any option — no real transaction
        </p>
        
        {paymentMethods.map(method => (
          <div
            key={method.id}
            onClick={() => setSelectedPayment(method.id)}
            className={`flex items-center gap-5 p-5 my-4 border-2 transition-all duration-300 cursor-pointer rounded-lg ${
              selectedPayment === method.id
                ? 'border-aura-accent bg-aura-accent/10 shadow-lg scale-105'
                : 'border-aura-border-dark hover:border-aura-accent hover:bg-aura-accent/5 hover:scale-102'
            }`}
          >
            <span className="text-2xl">{method.icon}</span>
            <span className="font-medium">{method.name}</span>
            <span className="ml-auto text-aura-accent font-semibold">{method.label}</span>
          </div>
        ))}
        
        <div className="text-3xl text-aura-accent font-playfair my-8 pt-8 border-t-2 border-dashed border-aura-border-dark">
          Total: ${getCartTotal().toFixed(2)}
        </div>
        
        {subscription.active && cart.length > 0 && (
          <div className="mb-4 p-3 bg-aura-accent/10 border border-aura-accent rounded-lg text-sm">
            📝 A dummy booking will be created for this order
          </div>
        )}
        
        <button 
          onClick={handlePayment} 
          disabled={processing}
          className={`btn-aura w-full mb-4 transition-all duration-300 ${processing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
        >
          {processing ? 'Processing...' : 'Confirm Dummy Payment'}
        </button>
        <div className="text-aura-text-dim-dark text-xs uppercase tracking-[1.5px] text-center">
          just a simulation — no money moved
        </div>
      </div>
    </>
  )
}

export default PaymentModal