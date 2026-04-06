import Container from "@/components/Container";
import FadeIn from "@/components/FadeIn";
import Button from "@/components/Button";
import Image from "next/image";
import imageMeeting from "@/images/meeting.jpg";
import imageWhiteboard from "@/images/whiteboard.jpg";
import imageLaptop from "@/images/laptop.jpg";

const HeroClinic = () => {
  return (
    <Container className="mt-20 sm:mt-28">
      <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
        <FadeIn className="lg:col-span-6 lg:pt-6">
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

        <FadeIn className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl">
            <div className="absolute -inset-8 -z-10 rounded-[44px] bg-[var(--color-accent-soft)] blur-2xl" />

            {/* Signature move: 3-image collage with a single AI “run” card */}
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-[36px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_24px_80px_rgba(22,23,27,0.10)]">
                <Image
                  alt=""
                  src={imageMeeting}
                  priority
                  className="h-[360px] w-full object-cover"
                />
              </div>

              <div className="pointer-events-none absolute -bottom-10 -left-6 z-20 hidden w-[52%] overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_22px_70px_rgba(22,23,27,0.10)] sm:block">
                <Image
                  alt=""
                  src={imageWhiteboard}
                  className="h-[220px] w-full object-cover"
                />
              </div>

              <div className="pointer-events-none absolute -right-6 -top-10 z-20 hidden w-[44%] overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface-strong)] shadow-[0_22px_70px_rgba(22,23,27,0.10)] sm:block">
                <Image
                  alt=""
                  src={imageLaptop}
                  className="h-[210px] w-full object-cover"
                />
              </div>

              <div className="absolute bottom-6 right-6 z-30 w-[280px] rounded-3xl border border-white/10 bg-[var(--color-text)] p-4 text-white shadow-[0_26px_90px_rgba(22,23,27,0.18)]">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.12em] text-white/80">
                    AI FOLLOW-UP
                  </p>
                  <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] text-white/85">
                    42s
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/85">
                  New inquiry detected. Response sent. Consultation request
                  routed to the front desk.
                </p>
                <div className="mt-4 h-px bg-white/10" />
                <p className="mt-3 text-xs text-white/70">
                  Outcome: fewer missed leads, faster bookings.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Container>
  );
};

export default HeroClinic;

