import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import StructuredData from "@/components/StructuredData";
import StylizedImage from "@/components/StylizedImage";
import {
  getIndustryBySlug,
  getServiceBySlug,
  services,
} from "@/content/site-content";
import { constructMetadata } from "@/config/site";
import { breadcrumbSchema, serviceSchema } from "@/config/schema";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    return constructMetadata({
      title: "Service not found",
      canonical: "/services",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: service.shortTitle,
    description: service.description,
    canonical: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }) {
  const service = getServiceBySlug(params.slug);

  if (!service) {
    notFound();
  }

  const relatedIndustries = service.relatedIndustries
    .map((slug) => getIndustryBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <StructuredData
        data={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.shortTitle, path: `/services/${service.slug}` },
          ]),
        ]}
      />

      <PageIntro eyebrow={service.eyebrow} title={service.title}>
        <p>{service.summary}</p>
      </PageIntro>

      <Container className="mt-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <StylizedImage
            src={service.image}
            shape={service.imageShape}
            sizes="(min-width: 1024px) 42rem, 100vw"
          />
          <div className="grid gap-8">
            <div className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.05)]">
              <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--color-text)]">
                Why this layer matters
              </h2>
              <div className="mt-4 space-y-5 text-base leading-8 text-[var(--color-muted)]">
                {service.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {service.outcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                >
                  <p className="text-sm leading-7 text-[var(--color-muted)]">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <Container className="mt-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              Highlights
            </p>
            <ul className="mt-5 space-y-4 text-base leading-8 text-[var(--color-muted)]">
              {service.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              Deliverables
            </p>
            <ul className="mt-5 space-y-4 text-base leading-8 text-[var(--color-muted)]">
              {service.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <Container className="mt-24">
        <div className="rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-10 shadow-[0_18px_60px_rgba(22,23,27,0.05)] sm:px-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
                Related clinic fits
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                Where this service usually matters most
              </h2>
            </div>
            <Link
              href="/process"
              className="text-sm font-semibold text-[var(--color-accent)] hover:text-[var(--color-accent-deep)]"
            >
              See the methodology
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedIndustries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-6 hover:border-[var(--color-accent)]"
              >
                <h3 className="font-display text-xl font-medium text-[var(--color-text)]">
                  {industry.shortTitle}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  {industry.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
