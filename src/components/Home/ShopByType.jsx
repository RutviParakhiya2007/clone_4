import React from 'react'

const ShopByType = () => {
  const shopTypes = [
    { title: 'DRONES', image: 'https://insidefpv.com/cdn/shop/files/Advik_13.png?v=1753091876&width=400' },
    { title: 'FPV DRONE FRAMES', image: 'https://insidefpv.com/cdn/shop/files/2.png?v=1698487655&width=600' },
    { title: 'FPV DRONE EQUIPMENTS', image: 'https://insidefpv.com/cdn/shop/files/3_c3a809b6-9726-42c9-a6fd-64d65f787e45.png?v=1698487655&width=600' },
    { title: 'FPV DRONE MOTORS', image: 'https://insidefpv.com/cdn/shop/files/Motor.jpg?v=1737802665&width=600' },
    { title: 'FPV DRONE ELECTRONICS', image: 'https://insidefpv.com/cdn/shop/files/4.png?v=1698487655&width=600' },
    { title: 'CONTROLLER & RECEIVER', image: 'https://insidefpv.com/cdn/shop/files/6.png?v=1698487655&width=600' },
    { title: 'PROPELLOR & TOOLS', image: 'https://insidefpv.com/cdn/shop/files/Prop.jpg?v=1737802526&width=600' },
    { title: 'BATTERY & CHARGER', image: 'https://insidefpv.com/cdn/shop/files/7.png?v=1698487655&width=600' },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">SHOP BY TYPE</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {shopTypes.map((type, index) => (
            <div 
              key={index}
              className="bg-light-gray rounded-lg overflow-hidden cursor-pointer card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="h-32 sm:h-40 md:h-48 lg:h-56 flex items-center justify-center p-3 sm:p-4">
                <img 
                  src={type.image}
                  alt={type.title}
                  className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h3 className="bg-white py-3 sm:py-4 px-3 sm:px-4 text-xs sm:text-sm font-bold text-secondary text-left">
                {type.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ShopByType