import React from "react";
import GridPattern from "./GridPattern";
import SectionIntro from "./SectionIntro";
import Container from "./Container";
import { GridList, GridListItem } from "./GridList";

const Values = () => {
  return (
    <div className="relative mt-24 pt-24 sm:mt-32 sm:pt-32 lg:mt-40 lg:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-gradient-to-b from-[var(--color-surface)]">
        <GridPattern
          className="absolute inset-0 h-full w-full fill-[var(--color-surface-strong)] stroke-[color:var(--color-border)] [mask-image:linear-gradient(to_bottom_left,white_40%,transparent_55%)]"
          yOffset={-270}
        />
      </div>
      <SectionIntro
        eyebrow="Principles"
        title="Premium brands win with restraint."
      >
        <p>
          Clinics do not need louder marketing. They need clearer trust, faster
          response, and systems that feel calm and professional.
        </p>
      </SectionIntro>
      <Container className="mt-24">
        <GridList>
          <GridListItem title="Clinic-safe">
            Copy and automation guardrails that protect your reputation.
          </GridListItem>
          <GridListItem title="Commercially sharp">
            Decisions are measured by bookings, not aesthetics alone.
          </GridListItem>
          <GridListItem title="Outcome-led">
            Speed-to-lead, local trust, and conversion are the core levers.
          </GridListItem>
          <GridListItem title="Transparent">
            Simple reporting and clear hand-off for your front desk.
          </GridListItem>
          <GridListItem title="Sustainable">
            Systems that run consistently, not one-off campaign spikes.
          </GridListItem>
          <GridListItem title="AI where it matters">
            Use automation to reduce missed leads and staff load, not for
            buzzwords.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  );
};

export default Values;
