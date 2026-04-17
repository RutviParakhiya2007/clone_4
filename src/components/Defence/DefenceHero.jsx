import React from 'react'
import { Link } from 'react-router-dom'

const DefenceHero = () => {
  return (
    <section className="w-full bg-defence-dark">
      <div className="relative w-full">
        <img 
          src="https://insidefpv.com/cdn/shop/files/Mask_group_2_8a8ee7fb-b544-4ca8-8c2a-abc0b270a065.png?v=1758788556&width=1800"
          alt="Defence Drones Banner"
          className="w-full h-auto"
        />
        <div className="absolute top-1/2 left-4 sm:left-8 md:left-12 lg:left-20 transform -translate-y-1/2">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 md:mb-6">DEFENCE DRONES</h1>
          <Link to="#" className="inline-block bg-red-600 text-white px-4 sm:px-6 md:px-8 lg:px-10 py-2 sm:py-2.5 md:py-3 lg:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-red-700 transition-all hover:scale-105">
            Download Brochure
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DefenceHero