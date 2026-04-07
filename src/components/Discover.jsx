import React from "react";
import Section from "./Section";
import imageConsultation from "@/images/clinic/clinic-consultation.jpg";
import { TagList, TagListItem } from "./TagList";

const Discover = () => {
  return (
    <Section title="Audit" image={{ src: imageConsultation, shape: 1 }}>
      <div className="space-y-6 text-base text-[var(--color-muted)]">
        <p>
          We start with the full patient journey: first impression, speed to
          response, and the trust signals that matter in local search.
        </p>
        <p>
          You get a clear map of what to fix, what to automate, and what to
          leave alone so the brand stays premium and clinic-friendly.
        </p>
        <p>
          Then we scope the system: timeline, priorities, and what we need from
          your front desk to make it work.
        </p>
      </div>
      <h3 className="mt-12 font-display text-base font-semibold text-[var(--color-text)]">
        Included in this phase
      </h3>
      <TagList className="mt-4">
        <TagListItem>Website + conversion review</TagListItem>
        <TagListItem>GBP audit</TagListItem>
        <TagListItem>Review flow mapping</TagListItem>
        <TagListItem>Offer + messaging refinement</TagListItem>
        <TagListItem>AI follow-up blueprint</TagListItem>
        <TagListItem>Launch plan</TagListItem>
      </TagList>
    </Section>
  );
};

export default Discover;
