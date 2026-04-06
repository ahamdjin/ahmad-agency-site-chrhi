import React from "react";
import FadeIn from "./FadeIn";
import Offices from "./Offices";
import Border from "./Border";
import Link from "next/link";
import SocialMedia from "./SocialMedia";

const ContactDetails = () => {
  return (
    <FadeIn>
      <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
        Locations
      </h2>
      <p className="mt-6 text-base text-[var(--color-muted)]">
        We work remotely and collaborate closely with your clinic team for
        copy, offers, and operational hand-off.
      </p>
      <Offices className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2" />
      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
          Email us
        </h2>
        <dl className="mt-6 grid grid-cols-1 gap-8 text-sm sm:grid-cols-2">
          {[
            ["General", "hello@ahmadagency.com"],
            ["Partnerships", "partners@ahmadagency.com"],
          ].map(([label, email]) => (
            <div key={email}>
              <dt className="font-semibold text-[var(--color-text)]">
                {label}
              </dt>
              <dd>
                <Link
                  href={`mailto:${email}`}
                  className="text-[var(--color-muted)] hover:text-[var(--color-text)]"
                >
                  {email}
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      </Border>
      <Border className="mt-16 pt-16">
        <h2 className="font-display text-base font-semibold text-[var(--color-text)]">
          Follow us
        </h2>
        <SocialMedia className="mt-6" />
      </Border>
    </FadeIn>
  );
};

export default ContactDetails;
