import React from 'react'

const Features = () => {
  const features = [
    {
      title: 'Priority Support',
      description: 'Dedicated assistance for mission-critical operations',
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_4.png?v=1752662870&width=500'
    },
    {
      title: 'Drone Crash Warranty',
      description: 'Warranty protection for plug-and-fly FPV drone kits',
      image: 'https://insidefpv.com/cdn/shop/files/Web_DesignArtboard_3.jpg?v=1701352555&width=800'
    },
    {
      title: 'Free Consultation',
      description: 'Guidance from defence-experienced pilots for FPV Drone',
      image: 'https://insidefpv.com/cdn/shop/files/Website_Cards_17.png?v=1753100285&width=400'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="h-40 sm:h-48 md:h-56 overflow-hidden">
                <img 
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-secondary">{feature.title}</h3>
                <p className="text-sm sm:text-base text-text-primary">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features