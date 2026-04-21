import React from 'react'
import SubscriptionCard from './SubscriptionCard'

const SubscriptionPlans = ({ onSubscribe }) => {
  const plans = [
    {
      tier: 'Silver',
      price: 49,
      features: ['2 advanced bookings/month', 'Pre-order food & drinks', 'Standard seating access', '5% off all orders'],
      isFeatured: false
    },
    {
      tier: 'Gold',
      price: 99,
      features: ['5 advanced bookings/month', 'Pre-order food & drinks', 'Priority table selection', '10% off all orders', 'Exclusive tasting events'],
      isFeatured: true
    },
    {
      tier: 'Platinum',
      price: 199,
      features: ['Unlimited bookings + priority', 'Pre-order food & drinks', 'VIP area access', '15% off all orders', 'Private tasting sessions', 'Guest passes (2/month)'],
      isFeatured: false
    }
  ]
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
      {plans.map(plan => (
        <SubscriptionCard
          key={plan.tier}
          {...plan}
          onSubscribe={() => onSubscribe(plan.tier.toLowerCase())}
        />
      ))}
    </div>
  )
}

export default SubscriptionPlans