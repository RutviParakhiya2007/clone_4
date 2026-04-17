import React from 'react'
import { Link } from 'react-router-dom'

const Blog = () => {
  const blogs = [
    {
      title: "Inside India's Drone Revolution: Army's 100K UAV Overhaul",
      link: '#'
    },
    {
      title: 'What makes a drone "Defence Grade"',
      link: '#'
    },
    {
      title: 'Complete Compliance Guide for Defence Drone Buyers',
      link: '#'
    }
  ]

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container-custom">
        <h2 className="section-title">Airborne Adventures</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.map((blog, index) => (
            <div 
              key={index}
              className="bg-light-gray p-6 sm:p-8 lg:p-10 rounded-lg card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-secondary leading-relaxed">{blog.title}</h3>
              <Link to={blog.link} className="text-primary font-semibold hover:text-primary-hover transition-colors">
                Read More →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Blog