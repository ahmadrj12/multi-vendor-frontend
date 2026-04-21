import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import { useNavigate } from 'react-router-dom'

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: "👋 Welcome to AURA Lab! I can help you find products, check subscriptions, make bookings, and more. Try asking: 'Show me coffee products' or 'Find Cold Brew'", sender: 'bot', type: 'text' }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const { products, subscription, addToCart } = useApp()
  const navigate = useNavigate()

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // Find products by name, category, or keyword
  const findProducts = (query) => {
    const lowerQuery = query.toLowerCase()
    
    // Search by product name
    const exactMatches = products.filter(p => 
      p.name.toLowerCase().includes(lowerQuery)
    )
    
    // Search by category
    const categoryMatches = products.filter(p => 
      p.cat.toLowerCase().includes(lowerQuery)
    )
    
    // Search by description
    const descriptionMatches = products.filter(p => 
      p.note.toLowerCase().includes(lowerQuery)
    )
    
    // Combine and remove duplicates
    const allMatches = [...exactMatches, ...categoryMatches, ...descriptionMatches]
    const uniqueMatches = allMatches.filter((product, index, self) => 
      index === self.findIndex(p => p.id === product.id)
    )
    
    return uniqueMatches
  }

  // Generate product suggestion HTML
  const renderProductSuggestions = (products) => {
    if (products.length === 0) return null
    
    return (
      <div className="mt-3 space-y-2">
        <div className="text-xs text-aura-accent mb-2">📦 Found {products.length} product(s):</div>
        {products.slice(0, 5).map(product => (
          <div 
            key={product.id}
            onClick={() => {
              navigate(`/product/${product.id}`)
              setIsOpen(false)
            }}
            className="product-suggestion p-3 bg-aura-accent/10 border-l-4 border-aura-accent rounded-lg cursor-pointer transition-all duration-300 hover:bg-aura-accent/20 hover:scale-102"
          >
            <div className="flex items-center gap-3">
              <img src={product.img} alt={product.name} className="w-12 h-12 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold text-sm">{product.name}</div>
                <div className="text-xs text-aura-text-dim-dark">{product.note.substring(0, 50)}...</div>
                <div className="text-aura-accent text-sm font-bold mt-1">${product.price.toFixed(2)}</div>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation()
                  addToCart(product)
                  addMessage(`Added ${product.name} to cart!`, 'bot', 'text')
                }}
                className="px-3 py-1 text-xs border border-aura-accent rounded hover:bg-aura-accent hover:text-black transition-all"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
        {products.length > 5 && (
          <div className="text-xs text-center text-aura-text-dim-dark mt-2">
            + {products.length - 5} more products. Type more specific name to see them all.
          </div>
        )}
      </div>
    )
  }

  const addMessage = (text, sender, type = 'text', products = null) => {
    setMessages(prev => [...prev, { text, sender, type, products }])
    scrollToBottom()
  }

  const generateAnswer = async (query) => {
    const lowerQuery = query.toLowerCase()
    
    // Check for product search
    const foundProducts = findProducts(query)
    
    if (foundProducts.length > 0) {
      if (foundProducts.length === 1) {
        const product = foundProducts[0]
        return {
          text: `🔍 I found **${product.name}** for you!\n\n📝 **Description:** ${product.note}\n💰 **Price:** $${product.price.toFixed(2)}\n🏷️ **Category:** ${product.cat}\n\nClick on the product below to view details or add to cart.`,
          products: foundProducts
        }
      } else {
        return {
          text: `🔍 I found **${foundProducts.length} products** matching "${query}":\n\nHere are the results. Click on any product to view details or add to cart.`,
          products: foundProducts
        }
      }
    }
    
    // Check for specific commands
    if (lowerQuery.includes('show all') || lowerQuery.includes('all products') || lowerQuery.includes('menu')) {
      return {
        text: `📋 Here's our complete menu with ${products.length} items. Click on any product below to explore!`,
        products: products
      }
    }
    
    if (lowerQuery.includes('coffee')) {
      const coffeeProducts = products.filter(p => p.cat === 'coffee')
      return {
        text: `☕ I found ${coffeeProducts.length} coffee items in our menu:`,
        products: coffeeProducts
      }
    }
    
    if (lowerQuery.includes('treats') || lowerQuery.includes('pastry') || lowerQuery.includes('dessert')) {
      const treatsProducts = products.filter(p => p.cat === 'treats')
      return {
        text: `🍰 Here are our delicious treats (${treatsProducts.length} items):`,
        products: treatsProducts
      }
    }
    
    if (lowerQuery.includes('specialty')) {
      const specialtyProducts = products.filter(p => p.cat === 'specialty')
      return {
        text: `✨ Our specialty items (${specialtyProducts.length} items):`,
        products: specialtyProducts
      }
    }
    
    if (lowerQuery.includes('cheapest') || lowerQuery.includes('lowest price')) {
      const cheapest = [...products].sort((a, b) => a.price - b.price)[0]
      return {
        text: `💰 The cheapest item on our menu is **${cheapest.name}** at $${cheapest.price.toFixed(2)}!\n\n${cheapest.note}`,
        products: [cheapest]
      }
    }
    
    if (lowerQuery.includes('expensive') || lowerQuery.includes('most expensive')) {
      const expensive = [...products].sort((a, b) => b.price - a.price)[0]
      return {
        text: `💎 The most premium item is **${expensive.name}** at $${expensive.price.toFixed(2)}!\n\n${expensive.note}`,
        products: [expensive]
      }
    }
    
    if (lowerQuery.includes('unsubscribe') || lowerQuery.includes('cancel subscription')) {
      if (subscription.active) {
        return { text: "To cancel your subscription, go to the Subscriptions page and click the 'Unsubscribe' button. Your membership will remain active until the end of the billing period.", products: null }
      } else {
        return { text: "You don't have an active subscription to cancel. Would you like to subscribe?", products: null }
      }
    }
    
    if (lowerQuery.includes('subscription') || lowerQuery.includes('subscribe')) {
      if (subscription.active) {
        return { text: `You have an active ${subscription.tier} subscription with ${subscription.maxBookings - subscription.bookingsUsed} bookings remaining. You can upgrade or unsubscribe from the Subscriptions page.`, products: null }
      } else {
        return { text: "We offer three subscription tiers:\n• Silver ($49/month): 2 bookings\n• Gold ($99/month): 5 bookings\n• Platinum ($199/month): Unlimited bookings + priority\n\nClick 'Subscribe' in the navigation menu to get started!", products: null }
      }
    }
    
    if (lowerQuery.includes('book') || lowerQuery.includes('reservation')) {
      if (!subscription.active) {
        return { text: "You need an active subscription to make reservations. Click 'Subscribe' in the navigation menu to choose a plan!", products: null }
      }
      if (subscription.bookingsUsed >= subscription.maxBookings) {
        return { text: `You've used all your ${subscription.maxBookings} bookings this month. Consider upgrading your subscription!`, products: null }
      }
      return { text: "You have bookings remaining! Head to 'My Bookings' page to make a reservation. You can choose from Main Hall, Mezzanine, Private Corner, or Garden seating.", products: null }
    }
    
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) 
      return { text: "👋 Hello! Welcome to AURA Lab. How can I assist you today? Try asking me to 'show coffee products' or 'find Cold Brew'!", products: null }
    
    if (lowerQuery.includes('hours') || lowerQuery.includes('open') || lowerQuery.includes('location')) 
      return { text: "📍 We're open Mon–Sun, 07:00 – 19:00. Located at 122 S. Experimental Ave, Arts District, LA 90013.", products: null }
    
    if (lowerQuery.includes('help') || lowerQuery.includes('what can you do')) {
      return { 
        text: "💡 Here's what I can help you with:\n\n• Find products by name (e.g., 'Show Cold Brew')\n• Browse by category ('Show coffee', 'Show treats')\n• Find cheapest/most expensive items\n• Check subscription status\n• Make reservations\n• Get store hours and location\n\nJust type your question!", 
        products: null 
      }
    }
    
    if (lowerQuery.includes('thanks') || lowerQuery.includes('thank you')) 
      return { text: "You're very welcome! 😊 Is there anything else I can help you with?", products: null }
    
    // Default response with suggestions
    return { 
      text: "I'm not sure about that. Here are some things you can ask me:\n\n• 'Show me coffee products'\n• 'Find Cold Brew'\n• 'What's the cheapest item?'\n• 'Show all treats'\n• 'How do I subscribe?'\n• 'Help' for more options",
      products: null 
    }
  }

  const sendMessage = async () => {
    if (!input.trim()) return
    
    const userMessage = input.trim()
    addMessage(userMessage, 'user', 'text')
    setInput('')
    setIsTyping(true)
    
    // Simulate typing delay
    setTimeout(async () => {
      const response = await generateAnswer(userMessage)
      addMessage(response.text, 'bot', 'text', response.products)
      setIsTyping(false)
    }, 500)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Quick suggestion buttons
  const quickSuggestions = [
    { text: "Show all products", icon: "📋" },
    { text: "Find coffee", icon: "☕" },
    { text: "Show treats", icon: "🍰" },
    { text: "Cheapest item", icon: "💰" },
    { text: "Help", icon: "💡" }
  ]

  return (
    <>
      {/* Chat Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-aura-accent border-none text-aura-bg-dark text-3xl cursor-pointer z-[2001] shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl group"
      >
        <span className="group-hover:rotate-12 transition-transform">💬</span>
      </button>
      
      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 w-[450px] h-[650px] bg-aura-surface-dark border-2 border-aura-accent rounded-2xl z-[2002] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-aura-accent/20 to-transparent border-b border-aura-accent flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-aura-accent flex items-center justify-center text-xl">
                ☕
              </div>
              <div>
                <h3 className="font-playfair text-xl text-aura-accent">AURA Assistant</h3>
                <p className="text-xs text-aura-text-dim-dark">Online • Ready to help</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="text-aura-text-dim-dark text-2xl hover:text-aura-accent transition-all duration-300 hover:rotate-90"
            >
              &times;
            </button>
          </div>
          
          {/* Messages */}
          <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div key={idx} className="flex flex-col">
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'bot' 
                      ? 'chat-message-bot self-start rounded-bl-sm' 
                      : 'chat-message-user self-end rounded-br-sm'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                </div>
                {msg.products && msg.products.length > 0 && (
                  <div className="mt-2 max-w-[85%] self-start">
                    {renderProductSuggestions(msg.products)}
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="chat-message-bot self-start rounded-2xl rounded-bl-sm p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-aura-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-aura-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-aura-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Quick Suggestions */}
          <div className="px-5 py-2 border-t border-aura-border-dark">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {quickSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInput(suggestion.text)
                    sendMessage()
                  }}
                  className="px-3 py-1 text-xs bg-aura-accent/10 border border-aura-accent/30 rounded-full hover:bg-aura-accent/20 hover:border-aura-accent transition-all whitespace-nowrap"
                >
                  {suggestion.icon} {suggestion.text}
                </button>
              ))}
            </div>
          </div>
          
          {/* Input Area */}
          <div className="p-5 border-t border-aura-border-dark flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about products, subscriptions, or type a product name..."
              className="flex-1 bg-white/5 border border-aura-border-dark rounded-full px-5 py-3 text-inherit font-outfit text-sm outline-none focus:border-aura-accent transition-all"
            />
            <button 
              onClick={sendMessage}
              disabled={!input.trim()}
              className="px-6 bg-aura-accent border-none rounded-full font-semibold text-aura-bg-dark uppercase tracking-[1px] text-xs transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default ChatBot