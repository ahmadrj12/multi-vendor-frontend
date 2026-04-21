import React, { useEffect, useState } from 'react'

const Loader = () => {
  const [show, setShow] = useState(true)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])
  
  if (!show) return null
  
  return (
    <div className="fixed inset-0 bg-aura-bg-dark z-[9999] flex items-center justify-center transition-opacity duration-1000">
      <h2 className="font-playfair text-4xl tracking-[15px] text-aura-accent italic">
        AURA
      </h2>
    </div>
  )
}

export default Loader