import Build from "@/components/Build";
import ContactSection from "@/components/ContactSection";
import Deliver from "@/components/Deliver";
import Discover from "@/components/Discover";
import PageIntro from "@/components/PageIntro";
import Values from "@/components/Values";
import { constructMetadata } from "@/config/site";
import React from "react";

export const metadata = constructMetadata({
  title: "Process",
  description:
    "How Ahmad Agency audits, installs, and improves clinic growth systems.",
  canonical: "/process",
});

const ProcessPage = () => {
  return (
    <>
      <PageIntro eyebrow="Systems" title="How the system gets installed">
        <p>
          A simple flow: audit what matters, implement the core, then optimize
          until bookings feel consistent.
        </p>
      </PageIntro>
      <div className="mt-24 space-y-24 [counter-reset:section] sm:mt-32 sm:space-y-32 lg:mt-40 lg:space-y-40">
        {/* Discover */}
        <Discover />
        {/* Build */}
        <Build />
        {/* Deliver */}
        <Deliver />
      </div>
      {/* Values */}
      <Values />
      <ContactSection />
    </>
  );
};

export default ProcessPage;
