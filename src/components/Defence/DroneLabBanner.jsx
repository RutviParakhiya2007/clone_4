import React from 'react'
import { Link } from 'react-router-dom'

const DroneLabBanner = () => {
  return (
    <section className="w-full bg-defence-dark">
      <div className="relative w-full">
        <img 
          src="https://insidefpv.com/cdn/shop/files/Untitled_design_22_1.jpg?v=1758874248&width=1800"
          alt="Drone Lab for Army"
          className="w-full h-auto"
        />
        <div className="absolute top-1/2 left-4 sm:left-8 md:left-12 lg:left-20 transform -translate-y-1/2">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-1 sm:mb-2">Drone lab for Army</h2>
          <p className="text-sm sm:text-base md:text-lg text-white mb-3 sm:mb-4">Test | Train | Deploy</p>
          <Link to="#" className="inline-block border-2 border-white text-white px-4 sm:px-6 md:px-8 py-1.5 sm:py-2 rounded-full font-semibold text-sm sm:text-base hover:bg-white hover:text-defence-dark transition-all">
            Know More
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DroneLabBanner