import ContactSection from "@/components/ContactSection";
import HeroClinic from "@/components/HeroClinic";
import StructuredData from "@/components/StructuredData";
import Services from "@/components/Services";
import SystemsPreview from "@/components/SystemsPreview";
import Testimonials from "@/components/Testimonials";
import { constructMetadata } from "@/config/site";
import {
  breadcrumbSchema,
  organizationSchema,
  professionalServiceSchema,
} from "@/config/schema";
import logoGreenLifeDark from "@/images/clients/green-life/logo-dark.svg";

export const metadata = constructMetadata({
  title: "Ahmad Agency",
  canonical: "/",
});

export default function Home() {
  return (
    <main>
      <StructuredData
        data={[
          organizationSchema(),
          professionalServiceSchema(),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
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
