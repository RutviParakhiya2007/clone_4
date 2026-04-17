import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    {
      title: 'ABOUT US',
      dropdown: [
        { name: 'Contact Us', path: '/contact' },
        { name: 'Our Story', path: '#' }
      ]
    },
    {
      title: 'OUR SEGMENTS',
      dropdown: [
        { name: 'FPV Drones', path: '#' },
        { name: 'Defence', path: '/defence' },
        { name: 'Agriculture', path: '#' }
      ]
    },
    {
      title: 'STORE',
      dropdown: [
        { name: 'All Collections', path: '#' },
        { name: 'Drones', path: '#' },
        { name: 'Frames', path: '#' },
        { name: 'Electronics', path: '#' },
        { name: 'Motor', path: '#' },
        { name: 'FPV Equipments', path: '#' },
        { name: 'Controller & Receiver', path: '#' },
        { name: 'Propeller & Tools', path: '#' },
        { name: 'Batteries & Chargers', path: '#' }
      ]
    },
    { title: 'DRONE LAB', path: '#' },
    { title: 'BLOGS', path: '#' },
    { title: 'CAREERS', path: '#' }
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container-custom py-3 sm:py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="logo">
            <img 
              src="https://insidefpv.com/cdn/shop/files/insidefpv_logo_website.png?v=1737974456&width=430"
              alt="InsideFPV Logo"
              className="h-8 sm:h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => (
              <li key={item.title} className="relative group">
                {item.dropdown ? (
                  <>
                    <span className="nav-link text-xs xl:text-sm font-semibold text-secondary cursor-pointer hover:text-primary transition-colors">
                      {item.title}
                    </span>
                    <ul className="dropdown-menu">
                      {item.dropdown.map((dropItem) => (
                        <li key={dropItem.name}>
                          <Link 
                            to={dropItem.path}
                            className="block px-4 py-2 text-sm text-text-primary hover:bg-light-gray hover:text-primary transition-colors"
                          >
                            {dropItem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link 
                    to={item.path}
                    className="nav-link text-xs xl:text-sm font-semibold text-secondary hover:text-primary transition-colors"
                  >
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="icon-link text-secondary hover:text-primary transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="9" r="7"/>
                <path d="M14 14L18 18" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="icon-link text-secondary hover:text-primary transition-colors">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="10" cy="6" r="4"/>
                <path d="M4 18C4 14.6863 6.68629 12 10 12C13.3137 12 16 14.6863 16 18"/>
              </svg>
            </button>
            <Link to="/cart" className="icon-link text-secondary hover:text-primary transition-colors relative">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 1H3L3.4 3M5 11H15L18 3H3.4M5 11L3.4 3M5 11L3 15H16M16 15C16 15.5523 15.5523 16 15 16C14.4477 16 14 15.5523 14 15M16 15C16 14.4477 16.4477 14 17 14C17.5523 14 18 14.4477 18 15C18 15.5523 17.5523 16 17 16C16.4477 16 16 15.5523 16 15ZM7 15C7 15.5523 6.55228 16 6 16C5.44772 16 5 15.5523 5 15C5 14.4477 5.44772 14 6 14C6.55228 14 7 14.4477 7 15Z"/>
              </svg>
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">0</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden flex flex-col gap-1.5"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-secondary transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-secondary transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-secondary transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 border-t border-gray-200">
            {navItems.map((item) => (
              <div key={item.title} className="py-2">
                {item.dropdown ? (
                  <>
                    <span className="block py-2 font-semibold text-secondary">{item.title}</span>
                    <div className="pl-4">
                      {item.dropdown.map((dropItem) => (
                        <Link
                          key={dropItem.name}
                          to={dropItem.path}
                          className="block py-2 text-sm text-text-primary hover:text-primary"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {dropItem.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className="block py-2 font-semibold text-secondary hover:text-primary"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header