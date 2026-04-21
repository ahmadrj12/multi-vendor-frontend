import React from 'react'
import { useApp } from '../../context/AppContext'

const CartPanel = ({ isOpen, onClose, onCheckout }) => {
  const { cart, removeFromCart, getCartTotal } = useApp()
  
  if (!isOpen) return null
  
  const handleRemoveFromCart = (index, e) => {
    e.stopPropagation()
    removeFromCart(index)
  }
  
  return (
    <>
      <div className="fixed inset-0 bg-black/85 z-[1500] backdrop-blur-md" onClick={onClose} />
      <div className="fixed top-0 right-0 w-[500px] h-full bg-aura-surface-dark border-l border-aura-border-dark z-[2000] transition-all duration-500 p-8 flex flex-col overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-playfair text-3xl italic">Your Bag</h2>
          <button onClick={onClose} className="text-white text-3xl hover:text-aura-accent">&times;</button>
        </div>
        
        <div className="flex-1">
          {cart.length === 0 ? (
            <div className="text-center mt-20">
              <p className="opacity-50 tracking-[2px] uppercase text-sm">
                Your bag is empty
              </p>
              <button 
                onClick={onClose}
                className="btn-aura mt-8 inline-block"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {cart.map((item, idx) => (
                <div key={item.cartId} className="flex gap-4 mb-6 pb-5 border-b border-white/10">
                  <img src={item.img} className="w-[80px] h-[80px] object-cover" alt={item.name} />
                  <div className="flex-1">
                    <h4 className="font-playfair text-lg">{item.name}</h4>
                    <p className="text-aura-accent mt-1">${item.price.toFixed(2)}</p>
                  </div>
                  <button 
                    onClick={(e) => handleRemoveFromCart(idx, e)} 
                    className="text-aura-text-dim-dark text-xs uppercase tracking-[1px] hover:text-red-500 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              ))}
              
              <div className="pt-6 border-t border-aura-border-dark mt-4">
                <div className="flex justify-between items-center text-xl mb-6">
                  <span className="font-playfair">Subtotal</span>
                  <span className="text-aura-accent font-playfair text-2xl">${getCartTotal().toFixed(2)}</span>
                </div>
                <button onClick={onCheckout} className="btn-aura w-full">
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default CartPanel