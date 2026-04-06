import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import SectionIntro from "@/components/SectionIntro";
import clsx from "clsx";

const systems = [
  {
    title: "AI receptionist + follow-up",
    body: "Responds fast, qualifies intent, and routes booking-ready leads to your team.",
    tag: "Speed",
  },
  {
    title: "Review engine",
    body: "Triggers review requests at the right moment and handles gentle follow-ups to build local trust.",
    tag: "Trust",
  },
  {
    title: "Local SEO + GBP",
    body: "Clinic pages that convert plus local signals that lift visibility where patients search.",
    tag: "Visibility",
  },
  {
    title: "Content + social systems",
    body: "Clinic-safe content pipelines that stay on-brand and consistent without draining staff time.",
    tag: "Consistency",
  },
];

function SystemCard({ title, body, tag, className }) {
  return (
    <div
      className={clsx(
        "rounded-4xl border border-[var(--color-border)] bg-[var(--color-surface-strong)] p-7 shadow-[0_18px_60px_rgba(22,23,27,0.07)]",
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
    </div>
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
              <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-[var(--color-text)] p-8 text-white shadow-[0_30px_100px_rgba(22,23,27,0.18)]">
                <div className="absolute inset-0 -z-10 bg-[radial-gradient(900px_500px_at_20%_10%,rgba(46,92,85,0.38),transparent_60%),radial-gradient(700px_520px_at_90%_30%,rgba(197,160,139,0.18),transparent_55%)]" />
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.12em] text-white/80">
                    SYSTEM RUN
                  </p>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    Live preview
                  </span>
                </div>
                <div className="mt-6 grid gap-3 font-mono text-[13px] leading-6 text-white/80">
                  <p>
                    <span className="text-white/55">09:14:02</span> inbound lead
                    (med spa) detected
                  </p>
                  <p>
                    <span className="text-white/55">09:14:06</span> AI replies
                    with availability + pricing range guardrails
                  </p>
                  <p>
                    <span className="text-white/55">09:14:18</span> intent
                    qualified: consultation request
                  </p>
                  <p>
                    <span className="text-white/55">09:14:21</span> booking link
                    sent, front desk notified
                  </p>
                  <p>
                    <span className="text-white/55">09:15:10</span> review flow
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
                      className="rounded-3xl border border-white/10 bg-white/5 p-4"
                    >
                      <p className="text-xs text-white/60">{k}</p>
                      <p className="mt-2 text-sm font-semibold text-white">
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

