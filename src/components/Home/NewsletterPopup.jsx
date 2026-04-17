import React, { useState, useEffect } from 'react'

const NewsletterPopup = () => {
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsActive(true)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsActive(false)
  }

  if (!isActive) return null

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 sm:p-8 md:p-10 max-w-md w-full relative text-center">
        <button 
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-2xl sm:text-3xl text-text-primary hover:text-primary"
        >
          &times;
        </button>
        
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3 text-secondary">Join the Flight Crew! 🚀</h3>
        <p className="text-sm sm:text-base text-text-primary mb-4 sm:mb-5">
          Sign up for our newsletter and become part of a community passionate about drones.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <input 
            type="email"
            placeholder="Enter your email"
            required
            className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-200 rounded-md text-sm sm:text-base"
          />
          <button type="submit" className="btn-primary text-sm sm:text-base whitespace-nowrap">
            Subscribe
          </button>
        </form>
      </div>
    </div>
  )
}

export default NewsletterPopup