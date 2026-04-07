import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import StructuredData from "@/components/StructuredData";
import StylizedImage from "@/components/StylizedImage";
import {
  blogPosts,
  getIndustryBySlug,
  getPostBySlug,
  getServiceBySlug,
} from "@/content/site-content";
import { constructMetadata } from "@/config/site";
import { articleSchema, breadcrumbSchema } from "@/config/schema";
import Link from "next/link";
import { notFound } from "next/navigation";

function formatDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    return constructMetadata({
      title: "Article not found",
      canonical: "/blog",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: post.title,
    description: post.description,
    canonical: `/blog/${post.slug}`,
    openGraphType: "article",
  });
}

export default function BlogPostPage({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const relatedServices = post.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean);
  const relatedIndustries = post.relatedIndustries
    .map((slug) => getIndustryBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <StructuredData
        data={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Journal", path: "/blog" },
            { name: post.shortTitle, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <PageIntro eyebrow="Journal" title={post.title}>
        <p>{post.excerpt}</p>
      </PageIntro>

      <Container className="mt-10">
        <div className="flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
          <span>{post.category}</span>
          <span>·</span>
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readingTime}</span>
        </div>
      </Container>

      <Container className="mt-12">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <StylizedImage
            src={post.image}
            shape={post.imageShape}
            sizes="(min-width: 1024px) 42rem, 100vw"
          />
          <div className="space-y-5 text-base leading-8 text-[var(--color-muted)]">
            {post.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>

      <Container className="mt-24">
        <article className="grid gap-8">
          {post.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.05)]"
            >
              <h2 className="font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-5 text-base leading-8 text-[var(--color-muted)]">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </Container>

      <Container className="mt-24">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              Related services
            </p>
            <div className="mt-5 grid gap-4">
              {relatedServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-5 hover:border-[var(--color-accent)]"
                >
                  <h3 className="font-display text-xl font-medium text-[var(--color-text)]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                    {service.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              Best fit industries
            </p>
            <div className="mt-5 grid gap-4">
              {relatedIndustries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-5 hover:border-[var(--color-accent)]"
                >
                  <h3 className="font-display text-xl font-medium text-[var(--color-text)]">
                    {industry.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                    {industry.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <ContactSection />
    </>
  );
}
