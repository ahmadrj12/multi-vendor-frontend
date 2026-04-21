import React from 'react'
import { testimonials } from '../../data/products'

const Leaderboard = () => {
  const sorted = [...testimonials].sort((a, b) => b.bookings - a.bookings)
  
  return (
    <div className="bg-aura-surface-dark border border-aura-border-dark p-8">
      <h2 className="font-playfair text-3xl mb-8">🏆 Top Reservers Leaderboard</h2>
      
      {sorted.map((t, index) => (
        <div key={t.id} className="flex items-center gap-5 py-4 border-b border-aura-border-dark last:border-b-0">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
            index === 0 ? 'bg-aura-accent text-aura-bg-dark' : 'bg-aura-accent/10 border border-aura-accent text-aura-accent'
          }`}>
            {index + 1}
          </div>
          <div className="flex-1">
            <div className="font-semibold">{t.name}</div>
            <div className="text-xs text-aura-accent uppercase">{t.tier} Member</div>
          </div>
          <div className="text-right">
            <div className="text-xl text-aura-accent font-bold">{t.bookings} bookings</div>
            <div className="text-xs text-aura-text-dim-dark">${t.spent.toLocaleString()} spent</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Leaderboard