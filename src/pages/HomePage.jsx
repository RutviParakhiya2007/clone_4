import React from 'react'
import Hero from '../components/Home/Hero'
import Segments from '../components/Home/Segments'
import ShopByType from '../components/Home/ShopByType'
import AdvikSection from '../components/Home/AdvikSection'
import Features from '../components/Home/Features'
import DefenceSection from '../components/Home/DefenceSection'
import ChooseBest from '../components/Home/ChooseBest'
import Rewards from '../components/Home/Rewards'
import Media from '../components/Home/Media'
import FAQ from '../components/Home/FAQ'
import Blog from '../components/Home/Blog'
import NewsletterPopup from '../components/Home/NewsletterPopup'

const HomePage = () => {
  return (
    <>
      <Hero />
      <Segments />
      <ShopByType />
      <AdvikSection />
      <Features />
      <DefenceSection />
      <ChooseBest />
      <Rewards />
      <Media />
      <FAQ />
      <Blog />
      <NewsletterPopup />
    </>
  )
}

export default HomePage