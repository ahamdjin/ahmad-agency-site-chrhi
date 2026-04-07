import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import { industries } from "@/content/site-content";
import { constructMetadata } from "@/config/site";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Industries",
  description:
    "Clinic-specific growth systems for med spas, cosmetic dentistry, and dermatology practices.",
  canonical: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageIntro eyebrow="Industries" title="A tighter fit for the clinics we actually want to help.">
        <p>
          We are not trying to serve every local business. The system is shaped
          for clinics where trust, visual polish, and response speed directly
          affect booked consultations.
        </p>
      </PageIntro>

      <Container className="mt-16">
        <div className="grid gap-6 md:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.06)] hover:-translate-y-1 hover:border-[var(--color-accent)]"
            >
              <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
                {industry.shortTitle}
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                {industry.title}
              </h2>
              <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
                {industry.summary}
              </p>
            </Link>
          ))}
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
