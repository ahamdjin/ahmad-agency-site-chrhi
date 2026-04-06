import React from "react";
import SectionIntro from "./SectionIntro";
import Container from "./Container";
import { GridList, GridListItem } from "./GridList";

const Cultures = () => {
  return (
    <div className="mt-24 rounded-4xl border border-[var(--color-border)] bg-[var(--color-surface-strong)] py-24 sm:mt-32 lg:mt-40 lg:py-32">
      <SectionIntro
        eyebrow="How We Work"
        title="Calm, precise, commercially sharp."
      >
        <p>
          Premium clinics do better with clarity than hype. These are the rules
          we build by.
        </p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          <GridListItem title="Clinic-first">
            Everything is tuned to your patient journey: trust, clarity, and
            booked consultations.
          </GridListItem>
          <GridListItem title="No buzzwords">
            We use AI where it creates leverage. We measure outcomes, not
            feature lists.
          </GridListItem>
          <GridListItem title="Systems, not one-offs">
            The goal is repeatable: better first impression, faster response,
            and stronger local trust.
          </GridListItem>
        </GridList>
      </Container>
    </div>
  );
};

export default Cultures;
