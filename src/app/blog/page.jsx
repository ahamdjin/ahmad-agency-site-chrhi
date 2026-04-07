import ContactSection from "@/components/ContactSection";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import { blogPosts } from "@/content/site-content";
import { constructMetadata } from "@/config/site";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Journal",
  description:
    "Practical articles on clinic websites, AI follow-up, reviews, and local visibility.",
  canonical: "/blog",
});

const BlogPage = () => {
  return (
    <>
      <PageIntro eyebrow="Journal" title="Clinic growth notes">
        <p>
          Short, practical guidance on conversion, local visibility, and
          follow-up systems for premium clinics.
        </p>
      </PageIntro>
      <Container className="mt-16">
        <div className="grid gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-8 shadow-[0_18px_60px_rgba(22,23,27,0.05)] hover:-translate-y-1 hover:border-[var(--color-accent)]"
            >
              <div className="flex flex-wrap gap-3 text-sm text-[var(--color-muted)]">
                <span>{post.category}</span>
                <span>·</span>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-[var(--color-text)]">
                {post.title}
              </h2>
              <p className="mt-4 max-w-3xl text-base leading-8 text-[var(--color-muted)]">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </Container>
      <ContactSection />
    </>
  );
};

export default BlogPage;
