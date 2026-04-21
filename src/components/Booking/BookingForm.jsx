import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'

const BookingForm = ({ onSuccess }) => {
  const { areas, timeSlots, products, subscription, addBooking } = useApp()
  
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '',
    partySize: '2',
    areaId: '',
    specialRequests: '',
    orders: []
  })
  
  const today = new Date().toISOString().split('T')[0]
  const maxDate = new Date()
  maxDate.setMonth(maxDate.getMonth() + 2)
  const maxDateStr = maxDate.toISOString().split('T')[0]
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleOrderToggle = (product) => {
    const exists = formData.orders.find(o => o.id === product.id)
    if (exists) {
      setFormData({
        ...formData,
        orders: formData.orders.filter(o => o.id !== product.id)
      })
    } else {
      setFormData({
        ...formData,
        orders: [...formData.orders, { ...product, quantity: 1 }]
      })
    }
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.time || !formData.areaId) {
      alert('Please fill in all required fields')
      return
    }
    
    const area = areas.find(a => a.id === formData.areaId)
    const total = formData.orders.reduce((sum, item) => sum + item.price, 0)
    
    const booking = {
      id: Date.now(),
      date: formData.date,
      time: formData.time,
      partySize: parseInt(formData.partySize),
      areaId: formData.areaId,
      areaName: area.name,
      specialRequests: formData.specialRequests,
      orders: formData.orders,
      total: total,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    }
    
    addBooking(booking)
    alert('✅ Reservation confirmed!')
    onSuccess()
  }
  
  return (
    <form onSubmit={handleSubmit} className="bg-aura-surface-dark border border-aura-border-dark p-10">
      <div className="mb-6">
        <label className="block mb-2 text-aura-accent uppercase tracking-[2px] text-sm">Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          min={today}
          max={maxDateStr}
          required
          className="w-full p-4 bg-white/5 border border-aura-border-dark text-inherit font-outfit focus:outline-none focus:border-aura-accent"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
        <div>
          <label className="block mb-2 text-aura-accent uppercase tracking-[2px] text-sm">Time</label>
          <select
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-full p-4 bg-white/5 border border-aura-border-dark text-inherit font-outfit focus:outline-none focus:border-aura-accent"
          >
            <option value="">Select time</option>
            {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        
        <div>
          <label className="block mb-2 text-aura-accent uppercase tracking-[2px] text-sm">Party Size</label>
          <select
            name="partySize"
            value={formData.partySize}
            onChange={handleChange}
            required
            className="w-full p-4 bg-white/5 border border-aura-border-dark text-inherit font-outfit focus:outline-none focus:border-aura-accent"
          >
            {[1,2,3,4,5,6,7,8,9,10].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block mb-2 text-aura-accent uppercase tracking-[2px] text-sm">Area</label>
        <select
          name="areaId"
          value={formData.areaId}
          onChange={handleChange}
          required
          className="w-full p-4 bg-white/5 border border-aura-border-dark text-inherit font-outfit focus:outline-none focus:border-aura-accent"
        >
          <option value="">Select area</option>
          {areas.map(a => <option key={a.id} value={a.id}>{a.name} - {a.description}</option>)}
        </select>
      </div>
      
      <div className="mb-6">
        <label className="block mb-2 text-aura-accent uppercase tracking-[2px] text-sm">Special Requests (optional)</label>
        <textarea
          name="specialRequests"
          value={formData.specialRequests}
          onChange={handleChange}
          rows="3"
          className="w-full p-4 bg-white/5 border border-aura-border-dark text-inherit font-outfit focus:outline-none focus:border-aura-accent resize-y"
        />
      </div>
      
      <h2 className="font-playfair text-2xl my-8">Pre-order Food & Drinks</h2>
      <p className="text-aura-text-dim-dark mb-8">Add items to your reservation and we'll have them ready when you arrive.</p>
      
      <div className="space-y-6 mb-8">
        {['coffee', 'specialty', 'treats'].map(cat => {
          const catProducts = products.filter(p => p.cat === cat)
          return (
            <div key={cat}>
              <h3 className="text-aura-accent mb-3 uppercase tracking-[2px] text-sm">{cat}</h3>
              <div className="space-y-3">
                {catProducts.map(p => (
                  <label key={p.id} className="flex items-center justify-between p-3 border border-aura-border-dark cursor-pointer hover:border-aura-accent">
                    <div className="flex items-center gap-4">
                      <input
                        type="checkbox"
                        checked={formData.orders.some(o => o.id === p.id)}
                        onChange={() => handleOrderToggle(p)}
                        className="w-5 h-5"
                      />
                      <div>
                        <strong>{p.name}</strong>
                        <span className="text-aura-text-dim-dark text-sm block">{p.note}</span>
                      </div>
                    </div>
                    <span className="text-aura-accent">${p.price.toFixed(2)}</span>
                  </label>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      
      <div className="pt-8 border-t border-aura-border-dark">
        <div className="flex justify-between items-center mb-5">
          <span className="font-playfair text-xl">Total</span>
          <span className="font-playfair text-3xl text-aura-accent">
            ${formData.orders.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
          </span>
        </div>
        <p className="text-aura-text-dim-dark text-sm mb-5">
          You have {subscription.maxBookings - subscription.bookingsUsed} bookings remaining this month.
        </p>
        <button type="submit" className="btn-aura w-full">
          Confirm Reservation
        </button>
      </div>
    </form>
  )
}

export default BookingForm