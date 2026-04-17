import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12 sm:py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* About Section */}
          <div>
            <h4 className="text-primary text-lg font-bold mb-4">About InsideFPV</h4>
            <p className="text-gray-300 mb-2">India's Leading FPV Drone Manufacturer</p>
            <p className="text-gray-300">Make-in-India tactical drones for defence, agriculture, and consumer applications</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-primary text-lg font-bold mb-4">Products</h4>
            <ul className="space-y-2">
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">FPV Drones</Link></li>
              <li><Link to="/defence" className="text-gray-300 hover:text-primary transition-colors">Defence Drones</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">Agriculture Drones</Link></li>
              <li><Link to="#" className="text-gray-300 hover:text-primary transition-colors">Drone Lab Setup</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary text-lg font-bold mb-4">Contact</h4>
            <p className="text-gray-300">For Defence Inquiries:</p>
            <a href="tel:08040138038" className="text-gray-300 hover:text-primary transition-colors">08040138038</a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-center pt-8 border-t border-gray-700">
          <p className="text-gray-400">&copy; 2025 InsideFPV. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer