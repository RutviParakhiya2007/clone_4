import React from 'react'
import ContactHero from '../components/Contact/ContactHero'
import ContactForm from '../components/Contact/ContactForm'
import ContactInfo from '../components/Contact/ContactInfo'
import MapSection from '../components/Contact/MapSection'

const ContactPage = () => {
  return (
    <>
      <ContactHero />
      <ContactForm />  {/* This already contains form + contact info */}
      {/* <ContactInfo />  If you want separate component, uncomment this and remove from ContactForm */}
      <MapSection />
    </>
  )
}

export default ContactPage