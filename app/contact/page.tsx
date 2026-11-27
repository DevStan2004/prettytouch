import React from 'react'
import ContactHero from '../component/contact/ContactHero'
import ContactCards from '../component/contact/ContactCards'
import ContactFormSection from '../component/contact/ContactFormSection'
import FaqPoliciesSection from '../component/contact/FaqPoliciesSection'

type Props = {}

const page = (props: Props) => {
  return (
    <>
        <ContactHero />
        <ContactCards />
        <ContactFormSection />
        <FaqPoliciesSection />
    </>
  )
}

export default page