import { useEffect, useRef } from 'react'

export const useScrollReveal = () => {
  const ref = useRef(null)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.1 }
    )
    
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((el) => observer.observe(el))
    
    return () => observer.disconnect()
  }, [])
  
  return ref
}