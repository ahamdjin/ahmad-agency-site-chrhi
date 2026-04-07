import React from "react";
import Section from "./Section";
import imageTreatment from "@/images/clinic/clinic-treatment-room.jpg";
import Blockquote from "./Blockquote";

const Build = () => {
  return (
    <Section title="Implement" image={{ src: imageTreatment, shape: 2 }}>
      <div className="space-y-6 text-base text-[var(--color-muted)]">
        <p>
          We ship the foundations first: a premium website, clean treatment
          pages, and the conversion flow your front desk actually wants.
        </p>
        <p>
          Then we layer the systems: AI-assisted follow-up, review flows, and
          local visibility improvements that compound over time.
        </p>
        <p>
          Everything stays clinic-safe with clear guardrails, so your brand
          feels premium and your team stays in control.
        </p>
      </div>
      <Blockquote
        author={{ name: "Clinic Manager", role: "Med Spa" }}
        className="mt-12"
      >
        The site finally matches the level of the clinic. And the follow-up
        feels like a real system, not staff scrambling.
      </Blockquote>
    </Section>
  );
};

export default Build;
