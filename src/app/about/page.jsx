import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import Cultures from "@/components/Cultures";
import PageIntro from "@/components/PageIntro";
import { StatList, StatListItem } from "@/components/StatList";
import { constructMetadata } from "@/config/site";
import React from "react";

export const metadata = constructMetadata({
  title: "About",
  description:
    "Why Ahmad Agency focuses on aesthetic, elective, and trust-led clinic growth systems.",
  canonical: "/about",
});

const AboutPage = () => {
  return (
    <>
      <PageIntro eyebrow="About" title="Clinic-first growth systems">
        <p>
          We help premium clinics win trust and bookings with a calmer brand,
          tighter conversion, and AI-assisted operations.
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>
            Ahmad Agency focuses on elective and aesthetic practices where
            first impression and follow-up speed directly influence booked
            consultations.
          </p>
          <p>
            Our work stays clinic-friendly: premium visuals, patient-safe copy,
            and systems that support your staff instead of replacing them.
          </p>
        </div>
      </PageIntro>
      <Container className="mt-16">
        <StatList>
          <StatListItem value="1 niche" label="Aesthetic and cosmetic clinics" />
          <StatListItem value="5 systems" label="Website, follow-up, SEO, reviews, content" />
          <StatListItem value="Clinic-safe" label="Premium tone, zero hype" />
        </StatList>
      </Container>
      <Cultures />
      <ContactSection />
    </>
  );
};

export default AboutPage;
