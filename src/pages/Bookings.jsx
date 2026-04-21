import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import BookingsList from '../components/Booking/BookingsList'
import BookingForm from '../components/Booking/BookingForm'

const Bookings = () => {
  const { subscription, bookings, cancelBooking } = useApp()
  const [showForm, setShowForm] = useState(false)
  
  if (!subscription.active) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
        <div className="text-center py-16 bg-aura-surface-dark border border-aura-border-dark">
          <h2 className="font-playfair text-3xl mb-5">Membership Required</h2>
          <p className="text-aura-text-dim-dark mb-8">You need an active subscription to make reservations.</p>
          <a href="/subscriptions" className="btn-aura inline-block">View Memberships</a>
        </div>
      </div>
    )
  }
  
  if (showForm) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
        <button onClick={() => setShowForm(false)} className="text-aura-accent text-sm uppercase tracking-[2px] mb-10 hover:underline">
          ← Back to Bookings
        </button>
        <BookingForm onSuccess={() => setShowForm(false)} />
      </div>
    )
  }
  
  const canBook = subscription.bookingsUsed < subscription.maxBookings
  
  return (
    <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
      <div className="flex justify-between items-center mb-10">
        <h1 className="font-playfair text-[clamp(2.5rem,5rem)] italic">My Bookings</h1>
        {canBook && (
          <button onClick={() => setShowForm(true)} className="btn-aura">
            + New Booking
          </button>
        )}
      </div>
      
      <BookingsList
        bookings={bookings}
        onCancel={cancelBooking}
        onModify={(id) => alert('Modify booking feature - would open edit form')}
      />
    </div>
  )
}

export default Bookings