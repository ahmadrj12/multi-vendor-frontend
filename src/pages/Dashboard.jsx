import React from 'react'
import StatsCards from '../components/Dashboard/StatsCards'
import BookingChart from '../components/Dashboard/BookingChart'
import Leaderboard from '../components/Dashboard/Leaderboard'

const Dashboard = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
      <h1 className="font-playfair text-[clamp(3rem,6rem)] text-center mb-5 italic" data-reveal>
        Analytics Dashboard
      </h1>
      <p className="text-center text-aura-text-dim-dark max-w-[600px] mx-auto mb-16" data-reveal>
        Track our growth and see the top reservers in the AURA community.
      </p>
      
      <StatsCards />
      <BookingChart />
      <Leaderboard />
    </div>
  )
}

export default Dashboard