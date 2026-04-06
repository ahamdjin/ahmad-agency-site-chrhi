import ContactSection from "@/components/ContactSection";
import HeroClinic from "@/components/HeroClinic";
import Services from "@/components/Services";
import SystemsPreview from "@/components/SystemsPreview";
import Testimonials from "@/components/Testimonials";
import logoGreenLifeDark from "@/images/clients/green-life/logo-dark.svg";

export default function Home() {
  return (
    <main>
      <HeroClinic />
      <SystemsPreview />
      <Testimonials
        className="mt-24 sm:mt-32 lg:mt-40"
        client={{ name: "Green Life", logo: logoGreenLifeDark }}
      >
        Our front desk finally stopped chasing missed leads. Inquiries get a
        clear response fast, and the ones that are ready to book are routed to
        the right person.
      </Testimonials>
      <Services />
      <ContactSection />
    </main>
  );
}
