import React from "react";
import SectionIntro from "./SectionIntro";
import Container from "./Container";
import FadeIn from "./FadeIn";
import StylizedImage from "./StylizedImage";
import Link from "next/link";
import { industries, services } from "@/content/site-content";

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
                src={services[0].image}
                shape={services[0].imageShape}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <div className="mt-16 grid gap-5 lg:mt-0 lg:w-1/2 lg:min-w-[33rem] lg:pl-4">
            {services.map((service) => (
              <FadeIn key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group block rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-6 shadow-[0_18px_60px_rgba(22,23,27,0.06)] hover:-translate-y-1 hover:border-[var(--color-accent)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-xl font-medium text-[var(--color-text)]">
                        {service.shortTitle}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                        {service.description}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
                      Explore
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
            <div className="flex flex-wrap gap-3 pt-2 text-sm text-[var(--color-muted)]">
              <Link
                href="/services"
                className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
              >
                See all services
              </Link>
              <span>·</span>
              <Link
                href={`/industries/${industries[0].slug}`}
                className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
              >
                See clinic fit by industry
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export default Services;
