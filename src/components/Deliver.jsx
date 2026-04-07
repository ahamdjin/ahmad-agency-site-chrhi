import React from "react";
import Section from "./Section";
import imageWaiting from "@/images/clinic/clinic-waiting.jpg";
import List, { ListItem } from "./List";

const Deliver = () => {
  return (
    <Section title="Optimize" image={{ src: imageWaiting, shape: 1 }}>
      <div className="space-y-6 text-base text-[var(--color-muted)]">
        <p>
          Launch is the starting line. We monitor what patients do, what staff
          sees, and where conversions drop.
        </p>
        <p>
          Then we tighten the system: refine offers, improve pages, and adjust
          follow-up scripts until bookings feel consistent.
        </p>
        <p>
          You end up with a clinic-ready growth engine: premium brand, cleaner
          reputation, and a front desk that is not buried in missed leads.
        </p>
      </div>
      <h3 className="mt-12 font-display text-base font-semibold text-[var(--color-text)]">
        Included in this phase
      </h3>
      <List>
        <ListItem title="Tracking + reporting">
          Simple reporting that connects actions to outcomes: lead volume,
          response time, and conversion.
        </ListItem>
        <ListItem title="Iteration">
          Landing page, offer, and follow-up improvements that compound instead
          of random redesigns.
        </ListItem>
        <ListItem title="Support + hand-off">
          Clear hand-off for your front desk and a system that stays stable as
          your clinic grows.
        </ListItem>
      </List>
    </Section>
  );
};

export default Deliver;
