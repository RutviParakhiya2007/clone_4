import React from 'react'
import { Link } from 'react-router-dom'

const Segments = () => {
  const segments = [
    {
      title: 'FPV Drones',
      description: 'High-performance FPV drones for various applications',
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_6.png?v=1752840001&width=400',
      link: '#'
    },
    {
      title: 'Defence',
      description: 'Tactical drones for defence and security operations',
      image: 'https://insidefpv.com/cdn/shop/files/Defe.png?v=1705487759&width=400',
      link: '/defence'
    },
    {
      title: 'Agriculture',
      description: 'Advanced agricultural drones for precision farming',
      image: 'https://insidefpv.com/cdn/shop/files/Agri.jpg?v=1705487759&width=400',
      link: '#'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">OUR SEGMENTS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {segments.map((segment, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="h-48 sm:h-56 md:h-64 overflow-hidden">
                <img 
                  src={segment.image}
                  alt={segment.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6 text-center">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3 text-secondary">{segment.title}</h3>
                <p className="text-sm sm:text-base text-text-primary mb-3 sm:mb-4">{segment.description}</p>
                <Link to={segment.link} className="btn-primary text-sm sm:text-base">
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Segments