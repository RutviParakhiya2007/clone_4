import React from 'react'
import { Link } from 'react-router-dom'

const DefenceDrones = () => {
  const drones = [
    {
      name: 'ADVIK',
      description: 'Advanced tactical FPV drone for defence operations',
      image: 'https://insidefpv.com/cdn/shop/files/1_84a4e11b-6fd1-4e0d-acca-f390cac0f5df.png?v=1758802237&width=400'
    },
    {
      name: 'ELEVATE V1',
      description: 'Long-range surveillance and reconnaissance drone',
      image: 'https://insidefpv.com/cdn/shop/files/2_1a7c8a2a-8d2a-4a71-84e6-7fea3f299d1a.png?v=1758802613&width=400'
    },
    {
      name: 'VIDYUT',
      description: 'High-speed tactical training and operations drone',
      image: 'https://insidefpv.com/cdn/shop/files/3_c1ef2c8e-21b5-4556-8946-a3cf887dd59f.png?v=1758802613&width=400'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-defence-dark">
      <div className="container-custom">
        <h2 className="section-title text-white">DRONES FOR DEFENCE</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {drones.map((drone, index) => (
            <div 
              key={index}
              className="bg-defence-card rounded-lg overflow-hidden border border-defence-border card-hover animate-fade-in-up"
            >
              <div className="h-48 sm:h-56 md:h-64 lg:h-72 bg-defence-dark flex items-center justify-center p-4 sm:p-6">
                <img 
                  src={drone.image}
                  alt={drone.name}
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h3 className="text-center text-xl sm:text-2xl font-bold py-3 sm:py-4 text-white">{drone.name}</h3>
              <p className="text-center text-defence-text px-4 pb-3 sm:pb-4 text-sm sm:text-base">{drone.description}</p>
              <Link to="#" className="block w-11/12 mx-auto mb-4 sm:mb-5 py-2 sm:py-3 bg-primary text-white text-center rounded font-semibold hover:bg-primary-hover transition-colors">
                Explore
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default DefenceDrones