import React from 'react'

const SubscriptionCard = ({ tier, price, features, isFeatured = false, onSubscribe }) => {
  return (
    <div className={`bg-aura-surface-dark border p-10 text-center transition-all cursor-pointer h-full flex flex-col ${
      isFeatured ? 'border-2 border-aura-accent relative' : 'border-aura-border-dark'
    } hover:border-aura-accent hover:-translate-y-2.5 hover:shadow-2xl`}>
      {isFeatured && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-aura-accent text-aura-bg-dark px-5 py-1 text-xs tracking-[2px] font-semibold whitespace-nowrap">
          MOST POPULAR
        </div>
      )}
      
      <h2 className="font-playfair text-3xl mb-4">{tier}</h2>
      <div className="text-5xl text-aura-accent font-playfair my-5">
        ${price}<small className="text-base text-aura-text-dim-dark">/month</small>
      </div>
      
      <ul className="list-none my-8 flex-1">
        {features.map((feature, idx) => (
          <li key={idx} className="py-3 border-b border-aura-border-dark text-aura-text-dim-dark last:border-b-0">
            <i className="text-aura-accent mr-2">✓</i> {feature}
          </li>
        ))}
      </ul>
      
      <button onClick={onSubscribe} className="btn-aura w-full">
        Subscribe Now
      </button>
    </div>
  )
}

export default SubscriptionCard