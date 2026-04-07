import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import { services } from "@/content/site-content";
import { constructMetadata } from "@/config/site";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Services",
  description:
    "Clinic websites, AI follow-up, local SEO, GBP support, and review management for premium aesthetic and elective clinics.",
  canonical: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Systems built around how premium clinics actually grow.">
        <p>
          We design the full chain, not isolated tactics: the website, the
          first reply, the local trust layer, and the review engine that keeps
          momentum moving toward booked consultations.
        </p>
      </PageIntro>

      <Container className="mt-16">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.06)] hover:-translate-y-1 hover:border-[var(--color-accent)]"
            >
              <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
                {service.shortTitle}
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                {service.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[var(--color-muted)]">
                {service.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {service.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Container>

      <Container className="mt-24">
        <div className="rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-10 shadow-[0_18px_60px_rgba(22,23,27,0.05)] sm:px-12">
          <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
            Methodology
          </p>
          <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
            Every service is built to support the next step in the chain.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-muted)]">
            We keep the system coherent: the site makes the clinic feel
            trustworthy, the follow-up protects momentum, local visibility earns
            the right traffic, and review growth strengthens conversion again.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link
              href="/process"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              See the implementation process
            </Link>
            <span className="text-[var(--color-muted)]">·</span>
            <Link
              href="/contact"
              className="text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              Book a strategy call
            </Link>
          </div>
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
