import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import ProductCard from './ProductCard'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { products, addToCart, toggleWishlist } = useApp()
  
  const product = products.find(p => p.id === parseInt(id))
  
  if (!product) {
    return <div className="text-center py-20">Product not found</div>
  }
  
  const recommendations = products.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4)
  
  return (
    <div className="pt-32 pb-20 container mx-auto px-5 max-w-[1600px]">
      <button onClick={() => navigate('/menu')} className="text-aura-accent text-sm uppercase tracking-[2px] mb-10 hover:underline">
        ← Back to menu
      </button>
      
      <div className="bg-aura-surface-dark border border-aura-border-dark p-16 mb-20">
        <div className="flex gap-16 flex-wrap">
          <img src={product.img} className="w-[300px] h-[300px] object-cover border border-aura-accent" />
          <div>
            <span className="text-aura-accent uppercase text-sm">{product.cat}</span>
            <h1 className="font-playfair text-6xl my-3">{product.name}</h1>
            <p className="text-xl max-w-[500px] my-8">{product.note}</p>
            <div className="text-4xl text-aura-accent mb-6">${product.price.toFixed(2)}</div>
            <button onClick={() => addToCart(product)} className="btn-aura mr-5">Add to bag</button>
            <button onClick={() => toggleWishlist(product.id)} className="btn-aura">♡ Wishlist</button>
          </div>
        </div>
      </div>
      
      <h2 className="font-playfair text-4xl mb-10 italic">you might also like</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {recommendations.map(rec => (
          <div key={rec.id} onClick={() => navigate(`/product/${rec.id}`)} className="bg-aura-surface-dark border border-aura-border-dark p-5 transition-all h-[400px] flex flex-col cursor-pointer hover:border-aura-accent">
            <div className="h-[200px] overflow-hidden mb-4">
              <img src={rec.img} className="w-full h-full object-cover" />
            </div>
            <span className="text-aura-accent text-xs">{rec.cat}</span>
            <h3 className="font-playfair text-xl my-2">{rec.name}</h3>
            <p className="text-sm text-aura-text-dim-dark">{rec.note.substring(0, 50)}...</p>
            <span className="text-aura-accent text-lg mt-2">${rec.price.toFixed(2)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductDetail