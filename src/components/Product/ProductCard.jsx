import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { useTheme } from '../../context/ThemeContext'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { wishlist, toggleWishlist, addToCart } = useApp()
  const { darkMode } = useTheme()
  const isWishlisted = wishlist.includes(product.id)
  const [isAdded, setIsAdded] = useState(false)

  const handleCardClick = (e) => {
    if (e.target.closest('.wishlist-btn') || e.target.closest('.add-to-cart-btn')) {
      return
    }
    navigate(`/product/${product.id}`)
  }

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 1500)
  }

  const handleWishlist = (e) => {
    e.stopPropagation()
    toggleWishlist(product.id)
  }

  return (
    <div 
      onClick={handleCardClick}
      className="relative rounded-xl p-6 transition-all duration-300 h-[600px] flex flex-col bg-aura-surface-dark border border-aura-border"
    >
      <button
        onClick={handleWishlist}
        className="absolute top-4 right-4 z-10 cursor-pointer wishlist-btn transition-all duration-300 hover:scale-110"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill={isWishlisted ? '#ff4757' : 'none'} stroke={isWishlisted ? '#ff4757' : darkMode ? 'white' : '#1a1a1a'} strokeWidth="2" className="hover:stroke-aura-accent transition-all">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
      
      <div className="h-[350px] overflow-hidden mb-6 rounded-lg">
        <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
      </div>
      
      <span className="text-aura-accent text-[0.65rem] tracking-[3px] uppercase font-semibold">{product.cat}</span>
      <h3 className="font-playfair text-[1.8rem] my-2">{product.name}</h3>
      <p className={`text-sm flex-1 font-light leading-relaxed ${darkMode ? 'text-aura-text-dim-dark' : 'text-aura-text-dim-light'}`}>
        {product.note}
      </p>
      
      <div className="flex justify-between items-center mt-6 pt-5 border-t border-aura-border">
        <span className="text-2xl font-playfair text-aura-accent font-bold">${product.price.toFixed(2)}</span>
        <button 
          onClick={handleAddToCart}
          className={`relative overflow-hidden px-6 py-3 text-sm border-2 border-aura-accent bg-transparent font-semibold uppercase tracking-[2px] rounded-lg transition-all duration-300 hover:scale-105 group ${
            isAdded ? 'bg-green-500 border-green-500 text-white' : 'text-aura-accent'
          }`}
        >
          <span className="relative z-10">
            {isAdded ? '✓ Added!' : 'Add to Cart'}
          </span>
          <span className="absolute inset-0 bg-aura-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
        </button>
      </div>
    </div>
  )
}

export default ProductCard