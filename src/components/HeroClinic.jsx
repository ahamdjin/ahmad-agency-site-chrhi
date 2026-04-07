import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import Image from "next/image";
import imageWaiting from "@/images/clinic/clinic-waiting.jpg";
import imageConsultation from "@/images/clinic/clinic-consultation.jpg";
import imageTreatment from "@/images/clinic/clinic-treatment-room.jpg";
import imageEquipment from "@/images/clinic/clinic-equipment.jpg";

const HeroClinic = () => {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-x-clip">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[var(--color-canvas)]" />
        <div className="absolute inset-0 bg-[radial-gradient(1000px_520px_at_35%_10%,rgba(46,92,85,0.14),transparent_62%),radial-gradient(900px_560px_at_82%_30%,rgba(197,160,139,0.14),transparent_60%)]" />
      </div>

      {/* Full-bleed visual plane (desktop). */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-full w-[56%] lg:block">
        <div className="absolute inset-y-16 left-0 right-[-8vw] overflow-hidden rounded-l-[56px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_38px_140px_rgba(22,23,27,0.14)]">
          <Image
            alt=""
            src={imageWaiting}
            priority
            fill
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[var(--color-canvas)]/75" />
        </div>

        <div className="absolute bottom-14 left-[-56px] z-10 w-[52%] overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_26px_90px_rgba(22,23,27,0.14)]">
          <Image
            alt=""
            src={imageConsultation}
            className="h-[280px] w-full object-cover"
          />
        </div>

        <div className="absolute top-14 left-[38%] z-10 w-[44%] overflow-hidden rounded-[32px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_26px_90px_rgba(22,23,27,0.14)]">
          <Image alt="" src={imageEquipment} className="h-[240px] w-full object-cover" />
        </div>

        <div className="absolute bottom-10 right-[10vw] z-20 w-[320px] rounded-4xl border border-white/10 bg-[var(--color-text)] p-5 text-white shadow-[0_34px_120px_rgba(22,23,27,0.22)]">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.12em] text-white/80">
              AI FOLLOW-UP
            </p>
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/85">
              under 60s
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-white/85">
            New inquiry detected. Response sent. Consultation request routed to
            the front desk.
          </p>
          <div className="mt-4 h-px bg-white/10" />
          <p className="mt-3 text-xs text-white/70">
            Outcome: fewer missed leads, more booked consults.
          </p>
        </div>
      </div>

      <Container className="pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="lg:col-span-6 lg:pt-10">
            <p className="text-sm font-semibold tracking-[0.14em] text-[var(--color-accent)]">
              BUILT FOR AESTHETIC AND COSMETIC PRACTICES
            </p>
            <h1 className="mt-5 font-display text-5xl font-medium tracking-tight text-[var(--color-text)] [text-wrap:balance] sm:text-7xl">
              Growth systems
              <br />
              <span className="font-serif text-[var(--color-accent)]">
                for aesthetic clinics
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-xl text-[var(--color-muted)]">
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
            <p className="mt-10 text-sm text-[var(--color-muted)]">
              Quiet, precise, clinic-friendly. Not another loud tech agency.
            </p>
          </FadeIn>

          {/* Mobile visual: strong single anchor + 2 supporting images */}
          <FadeIn className="lg:col-span-6 lg:hidden">
            <div className="relative mx-auto max-w-xl">
              <div className="absolute -inset-8 -z-10 rounded-[44px] bg-[var(--color-accent-soft)] blur-2xl" />
              <div className="overflow-hidden rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_24px_80px_rgba(22,23,27,0.10)]">
                <Image
                  alt=""
                  src={imageWaiting}
                  priority
                  className="h-[340px] w-full object-cover"
                />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_18px_70px_rgba(22,23,27,0.10)]">
                  <Image
                    alt=""
                    src={imageConsultation}
                    className="h-[190px] w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_18px_70px_rgba(22,23,27,0.10)]">
                  <Image
                    alt=""
                    src={imageTreatment}
                    className="h-[190px] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
};

export default HeroClinic;
