import React from 'react'

const Media = () => {
  const mediaLogos = ['Shark Tank India', 'Forbes 30 Under 30', 'KBC', 'Zee TV']

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white text-center">
      <div className="container-custom">
        <h2 className="section-title">MEDIA COVERAGE</h2>
        <p className="text-base sm:text-lg text-text-primary mb-6 sm:mb-8 lg:mb-10">We are officially featured on</p>
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
          {mediaLogos.map((logo, index) => (
            <div 
              key={index}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-light-gray rounded-lg font-semibold text-sm sm:text-base text-secondary"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Media