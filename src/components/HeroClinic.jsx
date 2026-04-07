import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import Image from "next/image";
import imageWaiting from "@/images/clinic/clinic-waiting.jpg";

const HeroClinic = () => {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--color-surface)]" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_520px_at_35%_10%,rgba(46,92,85,0.14),transparent_62%),radial-gradient(900px_560px_at_82%_30%,rgba(197,160,139,0.14),transparent_60%)]" />
      </div>

      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[50%] lg:block">
        <div className="absolute inset-y-16 left-0 right-[2vw] overflow-hidden rounded-[48px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_38px_140px_var(--color-shadow)]">
          <Image
            alt=""
            src={imageWaiting}
            priority
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[center_46%]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[var(--color-surface)]/72" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_100%_15%,rgba(46,92,85,0.14),transparent_60%)]" />
        </div>

        <div className="absolute bottom-12 left-[-24px] z-20 w-[332px] rounded-[32px] border border-[var(--color-accent-border)] bg-[var(--color-accent-deep)] p-5 text-[var(--color-text-inverse)] shadow-[0_34px_120px_rgba(22,23,27,0.22)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-text-inverse-muted)]">
              AI FOLLOW-UP
            </p>
            <span className="rounded-full bg-[rgba(247,243,238,0.08)] px-2.5 py-1 text-[11px] text-[var(--color-text-inverse)]">
              under 60s
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-[var(--color-text-inverse-muted)]">
            New inquiry detected. Response sent. Consultation request routed to
            the front desk.
          </p>
          <div className="mt-4 h-px bg-[var(--color-accent-border)]" />
          <p className="mt-3 text-xs text-[var(--color-text-inverse-muted)]">
            Outcome: fewer missed leads, more booked consults.
          </p>
        </div>
      </div>

      <Container className="pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-36 lg:pb-28">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="lg:col-span-6 lg:max-w-[38rem] lg:pt-8">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              BUILT FOR AESTHETIC AND COSMETIC PRACTICES
            </p>
            <h1 className="mt-5 max-w-[9.5ch] font-display text-5xl font-medium tracking-tight text-[var(--color-text)] [text-wrap:balance] sm:text-7xl xl:text-[5.8rem] xl:leading-[0.92]">
              Growth systems
              <br />
              <span className="font-serif text-[var(--color-accent)]">
                for aesthetic clinics
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-xl text-[var(--color-muted)]">
              A premium website, faster follow-up, stronger local trust.
              <br />
              AI is the engine, booked consultations are the output.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/contact">Book a strategy call</Button>
              <Button href="#systems" invert>
                See the systems
              </Button>
            </div>
            <p className="mt-8 max-w-md text-sm text-[var(--color-muted)]">
              Quiet, precise, clinic-friendly. Not another loud tech agency.
            </p>
          </FadeIn>

          <FadeIn className="lg:col-span-6 lg:hidden">
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -inset-8 -z-10 rounded-[44px] bg-[var(--color-accent-soft)] blur-2xl" />
              <div className="overflow-hidden rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_24px_80px_rgba(22,23,27,0.10)]">
                <Image
                  alt=""
                  src={imageWaiting}
                  priority
                  sizes="(min-width: 640px) 540px, calc(100vw - 48px)"
                  className="h-[340px] w-full object-cover"
                />
              </div>
              <div className="-mt-16 ml-auto max-w-[280px] rounded-[28px] border border-[var(--color-accent-border)] bg-[var(--color-accent-deep)] p-5 text-[var(--color-text-inverse)] shadow-[0_24px_80px_rgba(22,23,27,0.18)]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-text-inverse-muted)]">
                    SYSTEM LIVE
                  </p>
                  <span className="rounded-full bg-[rgba(247,243,238,0.08)] px-2.5 py-1 text-[11px] text-[var(--color-text-inverse)]">
                    00:57
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--color-text-inverse-muted)]">
                  Inquiry answered, front desk notified, booking link sent.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
};

export default HeroClinic;
