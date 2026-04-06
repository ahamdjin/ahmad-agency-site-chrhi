import React from "react";
import SectionIntro from "./SectionIntro";
import Container from "./Container";
import FadeIn from "./FadeIn";
import StylizedImage from "./StylizedImage";
import imageLaptop from "../images/laptop.jpg";
import List, { ListItem } from "./List";

const Services = () => {
  return (
    <>
      <SectionIntro
        eyebrow="Services"
        title="Everything a premium clinic needs to turn interest into bookings."
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>
          We focus on the full chain: first impression, speed-to-lead, and
          local trust. The tech is only useful if it produces booked
          consultations.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-[33.75rem] flex-none lg:w-[45rem]">
              <StylizedImage
                src={imageLaptop}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          {/* List item */}
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-[33rem] lg:pl-4">
            <ListItem title="Clinic website + conversion">
              Treatment pages built for local search and patient trust, with a
              booking flow designed to turn visits into consultations.
            </ListItem>
            <ListItem title="AI follow-up + lead routing">
              Instant, clinic-safe replies with clear guardrails. Qualified
              leads get routed to your front desk instead of getting lost.
            </ListItem>
            <ListItem title="GBP + local SEO">
              Reviews, listings, and on-page structure that lift visibility
              where patients actually search.
            </ListItem>
            <ListItem title="Reputation + content systems">
              Review requests, follow-ups, and content pipelines that stay
              premium and consistent without draining your staff.
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  );
};

export default Services;
