import React from 'react'
import AboutHero from '../component/about/AboutHero'
import OurStory from '../component/about/OurStory'
import PrinciplesSection from '../component/about/PrinciplesSection'
import ProcessSection from '../component/AccordionGallery'
import StudioSection from '../component/about/StudioSection'
import CtaBanner from '../component/CtaBanner'

type Props = {}

const page = (props: Props) => {
  return (
    <>
        <AboutHero />
        <OurStory />
        <PrinciplesSection />
        <ProcessSection />
        <StudioSection />
        <CtaBanner />
    </>
  )
}

export default page