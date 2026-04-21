import React from 'react'
import BookingCard from './BookingCard'

const BookingsList = ({ bookings, onCancel, onModify }) => {
  const upcoming = bookings.filter(b => b.status === 'confirmed' && new Date(b.date) >= new Date())
  const past = bookings.filter(b => b.status === 'completed' || new Date(b.date) < new Date())
  
  if (bookings.length === 0) {
    return (
      <div className="text-center py-16 bg-aura-surface-dark border border-aura-border-dark">
        <h2 className="font-playfair text-3xl mb-5">No Bookings Yet</h2>
        <p className="text-aura-text-dim-dark mb-8">Start by making your first reservation!</p>
      </div>
    )
  }
  
  return (
    <div>
      {upcoming.length > 0 && (
        <>
          <h2 className="font-playfair text-2xl my-8">Upcoming Reservations</h2>
          {upcoming.map(booking => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={onCancel}
              onModify={onModify}
            />
          ))}
        </>
      )}
      
      {past.length > 0 && (
        <>
          <h2 className="font-playfair text-2xl my-8">Past Bookings</h2>
          {past.map(booking => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={onCancel}
              onModify={onModify}
            />
          ))}
        </>
      )}
    </div>
  )
}

export default BookingsList