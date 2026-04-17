import React from 'react'
import { Link } from 'react-router-dom'

const DefenceSection = () => {
  const drones = [
    {
      name: 'ADVIK',
      image: 'https://insidefpv.com/cdn/shop/files/Advik_11.png?v=1752311435&width=400'
    },
    {
      name: 'ELEVATE V1',
      image: 'https://insidefpv.com/cdn/shop/files/3_a4172d89-1cd6-4504-b36b-0d30db329628.png?v=1751864971&width=400'
    },
    {
      name: 'VIDYUT',
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_17.png?v=1753100285&width=400'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-10 lg:mb-12">
          <h2 className="section-title mb-4 sm:mb-0">DRONES FOR DEFENCE</h2>
          <Link to="/defence" className="text-secondary font-semibold hover:text-primary transition-colors">
            View all →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {drones.map((drone, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden bg-gradient-to-b from-gray-100 to-gray-200 rounded-t-full">
                <img 
                  src={drone.image}
                  alt={drone.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h3 className="text-center text-xl sm:text-2xl font-bold py-4 sm:py-5 text-secondary">{drone.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DefenceSection