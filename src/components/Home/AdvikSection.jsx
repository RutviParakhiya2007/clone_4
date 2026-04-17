import React from 'react'
import { Link } from 'react-router-dom'

const AdvikSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-light-gray">
      <div className="container-custom">
        <div className="relative rounded-lg overflow-hidden">
          <img 
            src="https://insidefpv.com/cdn/shop/files/2_5.png?v=1753096034&width=1800"
            alt="Advik FPV"
            className="w-full h-auto"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black/50 p-6 sm:p-8 md:p-10 lg:p-12 rounded-lg text-center mx-4">
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 sm:mb-3">Advik FPV</h2>
              <p className="text-sm sm:text-base md:text-lg text-white mb-4 sm:mb-6">Flight Time upto 20 mins* - Range upto 6Km</p>
              <Link to="#" className="btn-primary text-sm sm:text-base md:text-lg px-6 sm:px-8 py-2.5 sm:py-3">
                Order Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdvikSection