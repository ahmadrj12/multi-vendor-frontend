import React from 'react'

const BookingCard = ({ booking, onCancel, onModify }) => {
  const statusClass = {
    'confirmed': 'status-confirmed',
    'completed': 'status-completed',
    'cancelled': 'status-cancelled'
  }[booking.status] || 'status-confirmed'
  
  const statusColors = {
    confirmed: 'bg-green-500/20 text-green-500 border-green-500',
    completed: 'bg-blue-500/20 text-blue-500 border-blue-500',
    cancelled: 'bg-red-500/20 text-red-500 border-red-500'
  }
  
  return (
    <div className="bg-aura-surface-dark border border-aura-border-dark p-8 mb-5 transition-all hover:border-aura-accent">
      <div className="flex justify-between items-center pb-5 border-b border-aura-border-dark mb-5">
        <div>
          <h3 className="font-playfair text-2xl">{booking.areaName}</h3>
          <p className="text-aura-text-dim-dark text-sm">Booking #{booking.id}</p>
        </div>
        <span className={`px-4 py-1 rounded-full text-xs uppercase tracking-[1px] border ${statusColors[booking.status]}`}>
          {booking.status.toUpperCase()}
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-5">
        <div className="flex items-center gap-2 text-aura-text-dim-dark">
          <span>📅</span>
          <span>{new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-2 text-aura-text-dim-dark">
          <span>⏰</span>
          <span>{booking.time}</span>
        </div>
        <div className="flex items-center gap-2 text-aura-text-dim-dark">
          <span>👥</span>
          <span>{booking.partySize} {booking.partySize === 1 ? 'guest' : 'guests'}</span>
        </div>
        <div className="flex items-center gap-2 text-aura-text-dim-dark">
          <span>📍</span>
          <span>{booking.areaName}</span>
        </div>
      </div>
      
      {booking.orders && booking.orders.length > 0 && (
        <div className="mt-5 pt-5 border-t border-aura-border-dark">
          <h4 className="text-aura-accent mb-4">Pre-ordered Items</h4>
          {booking.orders.map((item, idx) => (
            <div key={idx} className="flex justify-between py-2 text-sm text-aura-text-dim-dark">
              <span>{item.name} x{item.quantity || 1}</span>
              <span>${(item.price * (item.quantity || 1)).toFixed(2)}</span>
            </div>
          ))}
          <div className="flex justify-between pt-3 mt-3 border-t border-aura-border-dark font-semibold">
            <span>Total</span>
            <span>${booking.total.toFixed(2)}</span>
          </div>
        </div>
      )}
      
      {booking.status === 'confirmed' && new Date(booking.date) >= new Date() && (
        <div className="flex gap-3 mt-5">
          <button onClick={() => onModify(booking.id)} className="btn-aura px-5 py-2 text-sm">
            Modify
          </button>
          <button onClick={() => onCancel(booking.id)} className="px-5 py-2 text-sm border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all">
            Cancel
          </button>
        </div>
      )}
    </div>
  )
}

export default BookingCard