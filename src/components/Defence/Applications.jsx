import React from 'react'

const Applications = () => {
  const applications = [
    { title: 'TACTICAL OPERATIONS', image: 'https://insidefpv.com/cdn/shop/files/1_035dbfe4-a332-4382-a1b4-3147eb297edb.png?v=1721989966&width=600' },
    { title: 'AGRICULTURAL SUPPORT', image: 'https://insidefpv.com/cdn/shop/files/For_the_Kisans.png?v=1722257941&width=600' },
    { title: 'SURVEILLANCE', image: 'https://insidefpv.com/cdn/shop/files/Surveillance.png?v=1728386712&width=600' },
    { title: 'BORDER PATROL', image: 'https://insidefpv.com/cdn/shop/files/Border_Patrol.png?v=1728386711&width=600' },
    { title: 'FORCE PROTECTION & BASE SECURITY', image: 'https://insidefpv.com/cdn/shop/files/Force_Protection_Base_Security.png?v=1728386713&width=600' },
    { title: 'INTELLIGENCE GATHERING', image: 'https://insidefpv.com/cdn/shop/files/Surveillance_2.png?v=1728386713&width=600' },
    { title: 'AREA MONITORING', image: 'https://insidefpv.com/cdn/shop/files/Surveillance_3.png?v=1728386713&width=600' },
    { title: 'RECONNAISSANCE', image: 'https://insidefpv.com/cdn/shop/files/Recce.png?v=1728386713&width=600' },
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-defence-dark">
      <div className="container-custom">
        <h2 className="section-title text-white">APPLICATIONS</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {applications.map((app, index) => (
            <div 
              key={index}
              className="bg-defence-card rounded-lg overflow-hidden border border-defence-border cursor-pointer card-hover"
            >
              <div className="h-24 sm:h-32 md:h-36 lg:h-40 overflow-hidden">
                <img 
                  src={app.image}
                  alt={app.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <h3 className="p-2 sm:p-3 text-center text-xs sm:text-sm font-bold text-white min-h-[50px] sm:min-h-[60px] flex items-center justify-center">
                {app.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Applications