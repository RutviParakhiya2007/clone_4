import React from 'react'
import DefenceHero from '../components/Defence/DefenceHero'
import DefenceDrones from '../components/Defence/DefenceDrones'
import DroneLabBanner from '../components/Defence/DroneLabBanner'
import Applications from '../components/Defence/Applications'
import VideoSection from '../components/Defence/VideoSection'

const DefencePage = () => {
  return (
    <>
      <DefenceHero />
      <DefenceDrones />
      <DroneLabBanner />
      <Applications />
      <VideoSection />
    </>
  )
}

export default DefencePage