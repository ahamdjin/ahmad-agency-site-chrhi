import React from "react";
import Container from "./Container";
import FadeIn from "./FadeIn";
import Button from "./Button";
import Offices from "./Offices";

const ContactSection = () => {
  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn className="-mx-6 rounded-4xl bg-[var(--color-accent)] px-6 py-20 shadow-[0_30px_100px_var(--color-shadow)] sm:mx-0 sm:py-32 md:px-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl font-medium text-[var(--color-text-inverse)] [text-wrap:balance] sm:text-4xl">
            Ready to turn more inquiries into booked consultations?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-text-inverse-muted)]">
            We will review your current website, follow-up, and local presence,
            then map the system that fits your clinic.
          </p>
          <div className="mt-6 flex">
            <Button href={"/contact"} invert>
              Book a call
            </Button>
          </div>
          <div className="mt-10 border-t border-[var(--color-accent-border)] pt-10">
            <h3 className="font-display text-base font-semibold text-[var(--color-text-inverse)]">
              Locations
            </h3>
            <Offices
              invert
              className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2"
            />
          </div>
        </div>
      </FadeIn>
    </Container>
  );
};

export default ContactSection;
