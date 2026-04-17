import React from 'react'
import { Link } from 'react-router-dom'

const ChooseBest = () => {
  const products = [
    {
      name: 'Elevate V1 Drone',
      subtitle: 'For Surveillance',
      specs: ['300g', '4K HD video recording', '2.6km range', 'upto 60+ mins flight time'],
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_4.png?v=1752662870&width=500'
    },
    {
      name: 'Advik FPV',
      subtitle: 'For Surveillance',
      specs: ['Below 700g', '1080/4K', '4.9 km range', 'upto 20min flight time'],
      image: 'https://insidefpv.com/cdn/shop/files/2_5.png?v=1753096034&width=1800'
    },
    {
      name: 'Vidyut',
      subtitle: 'Advanced FPV Training Drone',
      specs: ['Below 500g', '1080/4K', 'Upto 2km range', 'Upto 15 mins flight time'],
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_17.png?v=1753100285&width=400'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">CHOOSE THE BEST</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="h-40 sm:h-48 md:h-56 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-1 text-secondary">{product.name}</h3>
                <p className="text-primary text-xs sm:text-sm mb-2 sm:mb-3">{product.subtitle}</p>
                <ul className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
                  {product.specs.map((spec, i) => (
                    <li key={i} className="text-xs sm:text-sm text-text-primary border-b border-gray-200 py-1">{spec}</li>
                  ))}
                </ul>
                <Link to="#" className="btn-secondary text-xs sm:text-sm inline-block">
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ChooseBest