import React from 'react'
import { useApp } from '../context/AppContext'
import SubscriptionPlans from '../components/Subscription/SubscriptionPlans'

const Subscriptions = () => {
  const { subscription, subscribe, unsubscribe } = useApp()
  
  const handleSubscribe = (tier) => {
    if (confirm(`Subscribe to ${tier} membership?`)) {
      subscribe(tier)
      alert(`✅ Successfully subscribed to ${tier} membership!`)
    }
  }
  
  return (
    <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
      <h1 className="font-playfair text-[clamp(3rem,6rem)] text-center mb-5 italic" data-reveal>
        Membership Tiers
      </h1>
      <p className="text-center text-aura-text-dim-dark max-w-[600px] mx-auto mb-16" data-reveal>
        Choose your membership level and enjoy exclusive benefits including advanced table reservations, priority seating, and special perks.
      </p>
      
      <SubscriptionPlans onSubscribe={handleSubscribe} />
      
      {subscription.active && (
        <div className="bg-aura-surface-dark border border-aura-border-dark p-10" data-reveal>
          <h2 className="font-playfair text-3xl mb-8">Your Current Membership</h2>
          <p><strong>Tier:</strong> {subscription.tier}</p>
          <p><strong>Bookings used:</strong> {subscription.bookingsUsed}/{subscription.maxBookings === Infinity ? '∞' : subscription.maxBookings}</p>
          <p><strong>Member since:</strong> {new Date(subscription.startDate).toLocaleDateString()}</p>
          <div className="flex gap-3 mt-5">
            <button onClick={() => window.location.href='/subscriptions'} className="btn-aura">
              Upgrade Membership
            </button>
            <button onClick={unsubscribe} className="btn-aura border-red-500 text-red-500 hover:bg-red-500 hover:text-white">
              Unsubscribe
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Subscriptions