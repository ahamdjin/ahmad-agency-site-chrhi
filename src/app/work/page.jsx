import PageIntro from "@/components/PageIntro";
import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import { constructMetadata } from "@/config/site";
import Link from "next/link";
import React from "react";

export const metadata = constructMetadata({
  title: "Results",
  description:
    "Booked-consultation outcomes Ahmad Agency helps clinics improve through websites, follow-up, and local trust systems.",
  canonical: "/work",
});

const WorkPage = () => {
  return (
    <>
      <PageIntro eyebrow="Results" title="Proof the system works.">
        <p>
          We focus on outcomes clinics care about: booked consultations, local
          trust, and a premium first impression.
        </p>
      </PageIntro>
      <Container className="mt-16">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Faster first reply",
              body: "New inquiries get a useful answer quickly, so intent does not cool off before the clinic responds.",
            },
            {
              title: "Stronger local trust",
              body: "Review growth and GBP alignment make the clinic look more established where patients compare options.",
            },
            {
              title: "Calmer premium positioning",
              body: "The website and messaging reflect the quality of the treatments instead of looking like a template.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.05)]"
            >
              <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                {item.title}
              </h2>
              <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-4 text-sm">
          <Link
            href="/services"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Explore the service layers
          </Link>
          <span className="text-[var(--color-muted)]">·</span>
          <Link
            href="/contact"
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
          >
            Book a strategy call
          </Link>
        </div>
      </Container>
      <ContactSection />
    </>
  );
};

export default WorkPage;
