import React from "react";
import ServicesHero from "../component/services/ServicesHero";
import ServiceMenu from "../component/services/ServiceMenu";
import SkinPrepSection from "../component/services/SkipPrepSection";
import HairStylesSection from "../component/services/HairStyleSelection";
import ArriveReadySection from "../component/services/ArriveReadySection";
import CtaBanner from "../component/CtaBanner";

type Props = {};

const page = (props: Props) => {
  return (
    <>
      <ServicesHero />
      <ServiceMenu />
      <SkinPrepSection />
      <HairStylesSection />
      <ArriveReadySection />
      <CtaBanner
        title="Found your"
        titleItalic="look?"
        description="Request a time online or call the studio — we'll confirm by text within one business day."
        primaryBtnText="Book an Appointment"
        secondaryBtnText="(512) 555-0148"
        showArrow={true}
      />
    </>
  );
};

export default page;
