import ContactDetails from "@/components/ContactDetails";
import ContactForm from "@/components/ContactForm";
import Container from "@/components/Container";
import PageIntro from "@/components/PageIntro";
import { constructMetadata } from "@/config/site";

export const metadata = constructMetadata({
  title: "Contact",
  description:
    "Book a strategy call with Ahmad Agency to review your website, follow-up, and local visibility system.",
  canonical: "/contact",
});

const ContactPage = () => {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Let’s map your growth system">
        <p>
          Share your clinic type, location, and your current bottleneck. We’ll
          reply with the next best step.
        </p>
      </PageIntro>
      <Container className="mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 gap-x-8 gap-y-24 lg:grid-cols-2">
          <ContactDetails />
          <ContactForm />
        </div>
      </Container>
    </>
  );
};

export default ContactPage;
