// Helper function to force reveal all elements
export const forceRevealElements = () => {
  try {
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach(el => {
      // Add revealed class immediately
      el.classList.add('revealed')
    })
  } catch (error) {
    console.log('Error in forceRevealElements:', error)
  }
}

// Helper function to reset and reveal elements with animation
export const resetAndReveal = () => {
  try {
    // First remove all revealed classes
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach(el => {
      el.classList.remove('revealed')
    })
    
    // Then re-apply with a small delay
    setTimeout(() => {
      const updatedElements = document.querySelectorAll('[data-reveal]')
      updatedElements.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('revealed')
        }, i * 50)
      })
    }, 100)
  } catch (error) {
    console.log('Error in resetAndReveal:', error)
  }
}

// Default export
export default { forceRevealElements, resetAndReveal }