import React from 'react'

const FAQ = () => {
  const faqs = [
    {
      question: 'What is insideFPV?',
      answer: 'insideFPV is a pioneering drone company that caters to a diverse range of sectors, providing drones for Consumers, Agriculture, and innovating solutions for Defence across various altitudes.'
    },
    {
      question: 'What makes insideFPV unique?',
      answer: 'insideFPV is recognized as India\'s first company to offer Plug and Fly FPV drones. This innovative approach simplifies the drone flying experience, making it easy, convenient, and safe for customers.'
    },
    {
      question: 'What about defence drones?',
      answer: 'Our defence drones are engineered to deliver high-performance aerial capabilities for critical missions. From surveillance and reconnaissance to tactical operations, insideFPV drones provide advanced technology, robust reliability, and adaptability to meet diverse defence requirements.'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-light-gray">
      <div className="container-custom max-w-4xl">
        <h2 className="section-title">Have Questions?</h2>
        <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white p-4 sm:p-6 rounded-lg shadow-sm">
              <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 text-secondary">{faq.question}</h3>
              <p className="text-sm sm:text-base text-text-primary leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
        <button className="btn-primary mx-auto block text-sm sm:text-base">
          Chat Now
        </button>
      </div>
    </section>
  )
}

export default FAQ