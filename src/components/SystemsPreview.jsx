import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import SectionIntro from "@/components/SectionIntro";
import clsx from "clsx";
import Link from "next/link";

const systems = [
  {
    title: "AI receptionist + follow-up",
    body: "Responds fast, qualifies intent, and routes booking-ready leads to your team.",
    tag: "Speed",
    href: "/services/ai-follow-up",
  },
  {
    title: "Review engine",
    body: "Triggers review requests at the right moment and handles gentle follow-ups to build local trust.",
    tag: "Trust",
    href: "/services/review-management",
  },
  {
    title: "Local SEO + GBP",
    body: "Clinic pages that convert plus local signals that lift visibility where patients search.",
    tag: "Visibility",
    href: "/services/local-seo-gbp",
  },
  {
    title: "Content + social systems",
    body: "Clinic-safe content pipelines that stay on-brand and consistent without draining staff time.",
    tag: "Consistency",
    href: "/blog",
  },
];

function SystemCard({ title, body, tag, href, className }) {
  const Component = href ? Link : "div";

  return (
    <Component
      href={href}
      className={clsx(
        "block rounded-4xl border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-7 shadow-[0_18px_60px_rgba(22,23,27,0.07)]",
        href && "hover:-translate-y-1 hover:border-[var(--color-accent)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-lg font-semibold text-[var(--color-text)]">
          {title}
        </h3>
        <span className="shrink-0 rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">
          {tag}
        </span>
      </div>
      <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{body}</p>
    </Component>
  );
}

const SystemsPreview = () => {
  return (
    <section id="systems" className="mt-24 sm:mt-32 lg:mt-40">
      <SectionIntro
        eyebrow="AI Systems"
        title="Technology that patients never see, results that they feel."
      >
        <p>
          We build clinic-friendly systems that run quietly in the background:
          faster response, cleaner reputation, stronger local visibility.
        </p>
      </SectionIntro>

      <Container className="mt-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="grid gap-6">
              {systems.map((s) => (
                <FadeIn key={s.title}>
                  <SystemCard {...s} />
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <FadeIn>
              <div className="relative overflow-hidden rounded-4xl border border-[var(--color-accent-border)] bg-[var(--color-accent-deep)] p-8 text-[var(--color-text-inverse)] shadow-[0_30px_100px_rgba(22,23,27,0.18)]">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_20%_10%,rgba(240,227,217,0.08),transparent_60%),radial-gradient(700px_520px_at_90%_30%,rgba(197,160,139,0.18),transparent_55%)]" />
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-text-inverse-muted)]">
                    SYSTEM RUN
                  </p>
                  <span className="rounded-full bg-[rgba(247,243,238,0.08)] px-3 py-1 text-xs text-[var(--color-text-inverse-muted)]">
                    Live preview
                  </span>
                </div>
                <div className="mt-6 grid gap-3 font-mono text-[13px] leading-6 text-[var(--color-text-inverse-muted)]">
                  <p>
                    <span className="text-[rgba(247,243,238,0.48)]">09:14:02</span> inbound lead
                    (med spa) detected
                  </p>
                  <p>
                    <span className="text-[rgba(247,243,238,0.48)]">09:14:06</span> AI replies
                    with availability + pricing range guardrails
                  </p>
                  <p>
                    <span className="text-[rgba(247,243,238,0.48)]">09:14:18</span> intent
                    qualified: consultation request
                  </p>
                  <p>
                    <span className="text-[rgba(247,243,238,0.48)]">09:14:21</span> booking link
                    sent, front desk notified
                  </p>
                  <p>
                    <span className="text-[rgba(247,243,238,0.48)]">09:15:10</span> review flow
                    queued for post-visit
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[
                    ["Response time", "Under 1 minute"],
                    ["Hand-off", "Front desk"],
                    ["Outcome", "Booked consult"],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-3xl border border-[var(--color-accent-border)] bg-[rgba(247,243,238,0.05)] p-4"
                    >
                      <p className="text-xs text-[rgba(247,243,238,0.56)]">{k}</p>
                      <p className="mt-2 text-sm font-semibold text-[var(--color-text-inverse)]">
                        {v}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SystemsPreview;
