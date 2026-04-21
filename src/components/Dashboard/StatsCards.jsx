import React from 'react'
import { testimonials, chartData } from '../../data/products'

const StatsCards = () => {
  const totalBookings = testimonials.reduce((sum, t) => sum + t.bookings, 0)
  const totalRevenue = testimonials.reduce((sum, t) => sum + t.spent, 0)
  const monthlyData = chartData.monthly.bookings
  const growthRate = Math.round(((monthlyData[monthlyData.length - 1] - monthlyData[monthlyData.length - 2]) / monthlyData[monthlyData.length - 2]) * 100)
  
  const stats = [
    { number: totalBookings, label: 'Total Bookings' },
    { number: `$${totalRevenue.toLocaleString()}`, label: 'Total Revenue' },
    { number: testimonials.length, label: 'Platinum Members' },
    { number: `${growthRate}%`, label: 'Growth Rate' }
  ]
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-aura-accent/10 border border-aura-accent p-5 text-center">
          <div className="text-4xl text-aura-accent font-playfair mb-2">{stat.number}</div>
          <div className="text-aura-text-dim-dark text-xs uppercase tracking-[1px]">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default StatsCards