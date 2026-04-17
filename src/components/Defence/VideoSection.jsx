import React from 'react'

const VideoSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-defence-dark">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl">
          <video controls autoPlay muted loop className="w-full h-auto">
            <source src="https://insidefpv.com/cdn/shop/videos/c/vp/fd072c97637740f0bbf51923d69b0fea/fd072c97637740f0bbf51923d69b0fea.HD-1080p-7.2Mbps-51617993.mp4?v=0" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  )
}

export default VideoSection