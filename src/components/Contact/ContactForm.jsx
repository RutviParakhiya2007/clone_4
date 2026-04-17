import React from 'react'

const ContactForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Form Section */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-secondary">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="bg-light-gray p-4 sm:p-6 md:p-8 rounded-lg">
              <div className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Full Name *</label>
                  <input type="text" required className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Email Address *</label>
                  <input type="email" required className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Phone Number *</label>
                  <input type="tel" required className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Subject *</label>
                  <input type="text" required className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Category</label>
                  <select className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors">
                    <option value="">Select Category</option>
                    <option value="defence">Defence Inquiries</option>
                    <option value="agriculture">Agriculture Solutions</option>
                    <option value="consumer">Consumer Drones</option>
                    <option value="drone-lab">Drone Lab Setup</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-secondary mb-1">Message *</label>
                  <textarea rows="6" required className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-border-color rounded-md text-sm sm:text-base focus:border-primary outline-none transition-colors resize-y"></textarea>
                </div>
                <button type="submit" className="w-full btn-primary text-sm sm:text-base py-3 sm:py-4">
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Info Section */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-secondary">Get in Touch</h2>
            <div className="space-y-4 sm:space-y-5">
              {/* Email Card */}
              <div className="flex gap-4 sm:gap-5 p-4 sm:p-5 bg-light-gray rounded-lg card-hover">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8L10.89 13.26C11.5 13.67 12.5 13.67 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2 text-secondary">Email</h3>
                  <p><a href="mailto:info@insidefpv.com" className="text-primary font-semibold hover:text-primary-hover transition-colors text-sm sm:text-base">info@insidefpv.com</a></p>
                  <p><a href="mailto:defence@insidefpv.com" className="text-primary font-semibold hover:text-primary-hover transition-colors text-sm sm:text-base">defence@insidefpv.com</a></p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex gap-4 sm:gap-5 p-4 sm:p-5 bg-light-gray rounded-lg card-hover">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 5C3 3.89543 3.89543 3 5 3H8.27924C8.70967 3 9.09181 3.27543 9.22792 3.68377L10.7257 8.17721C10.8831 8.64932 10.6694 9.16531 10.2243 9.38787L7.96701 10.5165C9.06925 12.9612 11.0388 14.9308 13.4835 16.033L14.6121 13.7757C14.8347 13.3306 15.3507 13.1169 15.8228 13.2743L20.3162 14.7721C20.7246 14.9082 21 15.2903 21 15.7208V19C21 20.1046 20.1046 21 19 21H18C9.71573 21 3 14.2843 3 6V5Z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2 text-secondary">Phone</h3>
                  <p><a href="tel:08040138038" className="text-primary font-semibold hover:text-primary-hover transition-colors text-sm sm:text-base">080 4013 8038</a></p>
                  <p className="text-xs sm:text-sm text-gray-500 italic">For Defence Inquiries</p>
                </div>
              </div>

              {/* Address Card */}
              <div className="flex gap-4 sm:gap-5 p-4 sm:p-5 bg-light-gray rounded-lg card-hover">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17.657 16.657L13.414 20.9C12.2426 22.0714 10.4142 22.0714 9.24264 20.9L4.99999 16.657C1.65714 13.3141 1.65714 7.68629 4.99999 4.34344C8.34284 1.00059 13.9706 1.00059 17.3135 4.34344C20.6563 7.68629 20.6563 13.3141 17.3135 16.657H17.657Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2 text-secondary">Address</h3>
                  <p className="text-sm sm:text-base text-text-primary">InsideFPV Technologies Pvt. Ltd.</p>
                  <p className="text-sm sm:text-base text-text-primary">Bangalore, Karnataka, India</p>
                </div>
              </div>

              {/* Hours Card */}
              <div className="flex gap-4 sm:gap-5 p-4 sm:p-5 bg-light-gray rounded-lg card-hover">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M12 6V12L16 14" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold mb-1 sm:mb-2 text-secondary">Business Hours</h3>
                  <p className="text-sm sm:text-base text-text-primary">Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p className="text-sm sm:text-base text-text-primary">Saturday: 10:00 AM - 4:00 PM</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="p-4 sm:p-5 bg-light-gray rounded-lg">
                <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-secondary">Follow Us</h3>
                <div className="flex gap-3 sm:gap-4">
                  {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                    <a 
                      key={social}
                      href="#"
                      className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all hover:-translate-y-1"
                    >
                      <span className="sr-only">{social}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <circle cx="12" cy="12" r="12"/>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm