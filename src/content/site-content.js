import imageConsultation from "@/images/clinic/clinic-consultation.jpg";
import imageEquipment from "@/images/clinic/clinic-equipment.jpg";
import imageTreatment from "@/images/clinic/clinic-treatment-room.jpg";
import imageWaiting from "@/images/clinic/clinic-waiting.jpg";
import imageLaptop from "@/images/laptop.jpg";
import imageMeeting from "@/images/meeting.jpg";
import imageWhiteboard from "@/images/whiteboard.jpg";

export const services = [
  {
    slug: "clinic-websites",
    eyebrow: "Service",
    title: "Clinic websites that feel premium and convert cleanly.",
    shortTitle: "Clinic websites",
    description:
      "Premium treatment pages, stronger booking journeys, and calmer messaging for aesthetic and elective clinics.",
    summary:
      "A clinic website should feel trustworthy in the first few seconds and make the next step obvious. We design around treatment confidence, local search intent, and patient-friendly conversion.",
    intro: [
      "Most clinic sites either feel generic or overloaded. Both make premium treatments feel smaller than they are.",
      "We build editorial, clinic-first websites that help patients understand the offer, trust the practice, and move toward a consultation without friction.",
    ],
    highlights: [
      "Homepage and treatment-page hierarchy shaped around patient trust",
      "Local landing page structure for services and locations",
      "Conversion paths that support bookings without looking aggressive",
    ],
    deliverables: [
      "Homepage and treatment/service page system",
      "Brand-led design direction aligned to premium clinic expectations",
      "Booking CTA hierarchy and consultation-flow mapping",
      "Core SEO structure so the site can grow into a content asset",
    ],
    outcomes: [
      "Better first impression for higher-ticket treatments",
      "Cleaner path from discovery to consultation request",
      "A site that supports every other growth channel instead of weakening them",
    ],
    relatedIndustries: ["med-spas", "cosmetic-dentistry", "dermatology-clinics"],
    image: imageWaiting,
    imageShape: 1,
  },
  {
    slug: "ai-follow-up",
    eyebrow: "Service",
    title: "AI follow-up that responds faster without feeling robotic.",
    shortTitle: "AI follow-up",
    description:
      "Clinic-safe lead response, qualification, and routing that helps the front desk stay fast without sounding scripted.",
    summary:
      "Speed-to-lead matters most when interest is high and attention is short. We design AI follow-up systems that answer quickly, protect the brand tone, and hand real intent to your team.",
    intro: [
      "New inquiries often land at the worst time: between patients, after hours, or when the front desk is already stretched.",
      "We install a guided follow-up layer that replies fast, shares the right next step, and routes ready-to-book leads without replacing the staff experience.",
    ],
    highlights: [
      "Fast first reply with tone guardrails and pricing boundaries",
      "Intent qualification before the lead reaches staff",
      "Hand-off logic for consultations, questions, and review requests",
    ],
    deliverables: [
      "Lead-response conversation flows",
      "Clinic-safe messaging rules and escalation logic",
      "Routing into booking links, forms, or front-desk workflows",
      "Reporting on response time, hand-offs, and booked outcomes",
    ],
    outcomes: [
      "Fewer missed inquiries after hours or during busy periods",
      "Less manual back-and-forth before a patient is ready to book",
      "A faster and calmer front-desk workflow",
    ],
    relatedIndustries: ["med-spas", "cosmetic-dentistry"],
    image: imageConsultation,
    imageShape: 0,
  },
  {
    slug: "local-seo-gbp",
    eyebrow: "Service",
    title: "Local SEO and GBP systems built around how patients actually search.",
    shortTitle: "Local SEO + GBP",
    description:
      "Local pages, Google Business Profile structure, and search signals designed for premium clinics and elective treatments.",
    summary:
      "Clinics win local search by combining strong site structure, trusted location signals, and a review profile that feels alive. We connect those pieces so visibility improves without scatter.",
    intro: [
      "Local visibility is rarely one single fix. It is the compound result of site structure, reviews, GBP signals, and treatment relevance.",
      "We build the system underneath that visibility so the clinic can rank, look credible, and convert the traffic it earns.",
    ],
    highlights: [
      "Service and location architecture for local intent",
      "GBP optimization tied to what the site says and proves",
      "Internal links that connect services, industries, and articles",
    ],
    deliverables: [
      "Service, city, and treatment-page structure",
      "Google Business Profile optimization and content support",
      "On-page metadata, schema, and internal linking",
      "Editorial topics that support local search growth over time",
    ],
    outcomes: [
      "Stronger visibility where patients compare providers",
      "Better alignment between search traffic and what the clinic offers",
      "A more defensible local presence over time",
    ],
    relatedIndustries: ["med-spas", "dermatology-clinics", "cosmetic-dentistry"],
    image: imageEquipment,
    imageShape: 2,
  },
  {
    slug: "review-management",
    eyebrow: "Service",
    title: "Review management that grows trust without making the clinic feel pushy.",
    shortTitle: "Review management",
    description:
      "Review request flows, follow-up timing, and reputation support that help premium clinics build visible local trust.",
    summary:
      "Reputation growth works best when the request feels natural, the timing is correct, and the follow-up stays respectful. We turn reviews into a consistent system instead of a random task.",
    intro: [
      "Many clinics know reviews matter but rely on manual reminders, irregular staff prompts, or awkward asks.",
      "We design a review engine that fits the patient journey and makes trust-building part of the system, not an occasional effort.",
    ],
    highlights: [
      "Post-visit review timing designed for better response rates",
      "Gentle follow-up logic that protects the brand feel",
      "Reputation support connected to GBP and local SEO",
    ],
    deliverables: [
      "Review request sequence and follow-up logic",
      "Placement rules for on-site and post-visit prompts",
      "Visibility support for GBP and testimonial usage",
      "Staff guidance so the system feels consistent in practice",
    ],
    outcomes: [
      "More visible trust at the exact moment patients compare clinics",
      "A stronger review profile without constant manual chasing",
      "Better support for local rankings and conversion at once",
    ],
    relatedIndustries: ["med-spas", "dermatology-clinics"],
    image: imageTreatment,
    imageShape: 0,
  },
];

export const industries = [
  {
    slug: "med-spas",
    eyebrow: "Industry",
    title: "Growth systems for med spas that need premium trust, not loud marketing.",
    shortTitle: "Med spas",
    description:
      "Clinic-friendly websites, follow-up, reviews, and visibility systems for med spas selling premium aesthetic treatments.",
    summary:
      "Med spas compete on visual polish, trust, and responsiveness. The site has to look premium, the replies have to feel calm, and the local presence has to reinforce quality.",
    intro: [
      "For med spas, premium perception starts before the consultation. Patients judge the offer through visuals, speed, and local credibility.",
      "We shape the full system so the clinic feels refined online and easier to choose when people compare treatment options.",
    ],
    focus: [
      "Premium visual hierarchy for higher-value treatments",
      "Fast inquiry response for treatment shoppers with questions",
      "Review and GBP support that strengthens local trust",
    ],
    fitSignals: [
      "High-ticket treatment mix and premium positioning",
      "Need for a calmer brand than generic med-spa templates",
      "A front desk that needs better response support during busy periods",
    ],
    relatedServices: [
      "clinic-websites",
      "ai-follow-up",
      "local-seo-gbp",
      "review-management",
    ],
    image: imageConsultation,
    imageShape: 2,
  },
  {
    slug: "cosmetic-dentistry",
    eyebrow: "Industry",
    title: "Growth systems for cosmetic dentistry practices where trust drives higher-ticket cases.",
    shortTitle: "Cosmetic dentistry",
    description:
      "Trust-led websites, local search structure, and patient follow-up systems for cosmetic dentistry and smile-focused practices.",
    summary:
      "Cosmetic dentistry patients compare carefully. They are weighing credibility, treatment confidence, and whether the practice feels premium enough for a personal decision.",
    intro: [
      "The clinic has to look competent, modern, and calm without drifting into generic healthcare design or noisy sales language.",
      "We shape the online journey so the practice feels like the right next step before a consultation ever happens.",
    ],
    focus: [
      "Treatment pages that explain value without losing elegance",
      "Local search support for cosmetic and elective dental intent",
      "Response systems that keep the front desk organized",
    ],
    fitSignals: [
      "Smile-design or higher-value cosmetic case focus",
      "Need to elevate perception beyond ordinary dental templates",
      "Strong reliance on trust, reviews, and visual credibility",
    ],
    relatedServices: ["clinic-websites", "ai-follow-up", "local-seo-gbp"],
    image: imageWaiting,
    imageShape: 1,
  },
  {
    slug: "dermatology-clinics",
    eyebrow: "Industry",
    title: "Growth systems for dermatology clinics balancing medical trust with elective demand.",
    shortTitle: "Dermatology clinics",
    description:
      "Conversion-led websites, local visibility, and review systems for dermatology clinics with medical and elective services.",
    summary:
      "Dermatology clinics often need to serve both clinical trust and elective interest. That makes clarity, reputation, and page structure especially important.",
    intro: [
      "When the service mix spans medical and elective care, the site has to guide patients cleanly without making either side feel neglected.",
      "We build clearer service architecture, stronger local visibility, and reputation systems that support both trust and growth.",
    ],
    focus: [
      "Service structure for mixed medical and elective demand",
      "Local SEO tied to treatment intent and location relevance",
      "Review systems that strengthen authority and reassurance",
    ],
    fitSignals: [
      "Mixed service offerings that need clearer structure",
      "Need for local visibility across multiple treatment categories",
      "A reputation profile that needs more consistency",
    ],
    relatedServices: [
      "clinic-websites",
      "local-seo-gbp",
      "review-management",
    ],
    image: imageTreatment,
    imageShape: 0,
  },
];

export const blogPosts = [
  {
    slug: "faster-speed-to-lead-for-aesthetic-clinics",
    title: "How aesthetic clinics reduce speed-to-lead without stressing the front desk",
    shortTitle: "Speed-to-lead for clinics",
    category: "AI Follow-up",
    date: "2026-04-07",
    readingTime: "5 min read",
    description:
      "A practical look at how clinics can respond faster to new inquiries while keeping tone, hand-off, and booking flow under control.",
    excerpt:
      "Fast replies matter, but not if they make the clinic sound robotic. The right system answers quickly, protects the tone, and hands intent to staff cleanly.",
    intro: [
      "Most clinics know slow response hurts conversion. The harder part is improving speed without adding more pressure to the front desk.",
      "A strong follow-up system is less about sounding clever and more about removing dead time between inquiry, reply, and hand-off.",
    ],
    sections: [
      {
        heading: "The real bottleneck is usually timing, not effort",
        body: [
          "Front-desk teams already carry patient communication, scheduling, and in-person flow. New leads arrive when attention is split.",
          "That means the right system has to absorb the first response cleanly instead of depending on perfect manual timing.",
        ],
      },
      {
        heading: "Good AI follow-up protects the brand tone",
        body: [
          "The first reply should feel helpful, concise, and clinic-safe. It should not oversell, improvise pricing, or make promises the staff cannot honor.",
          "Tone guardrails are what make the difference between useful automation and generic chatbot noise.",
        ],
      },
      {
        heading: "The hand-off is where the booking gets saved",
        body: [
          "Once intent is clear, the system should route the patient to the right next step: booking link, front desk, or consultation form.",
          "That hand-off is what turns a quick reply into booked movement.",
        ],
      },
    ],
    relatedServices: ["ai-follow-up"],
    relatedIndustries: ["med-spas", "cosmetic-dentistry"],
    image: imageMeeting,
    imageShape: 1,
  },
  {
    slug: "clinic-website-mistakes-that-make-premium-treatments-feel-generic",
    title: "The clinic website mistakes that make premium treatments feel generic",
    shortTitle: "Why clinic sites feel generic",
    category: "Websites",
    date: "2026-04-07",
    readingTime: "6 min read",
    description:
      "Why premium clinics lose perceived value online, and how better hierarchy, imagery, and service structure change that.",
    excerpt:
      "A premium treatment offer can feel ordinary online when the layout, imagery, and copy all look borrowed. The fix is usually structural, not decorative.",
    intro: [
      "Patients often experience the brand through the site before they ever meet the team. If the site feels generic, the treatment can feel generic too.",
      "That is why premium clinic web design is not just aesthetics. It is positioning.",
    ],
    sections: [
      {
        heading: "Too much sameness weakens premium perception",
        body: [
          "Template layouts, stock-sounding headlines, and crowded treatment grids flatten the brand.",
          "Premium clinics need restraint, hierarchy, and one strong visual point of view.",
        ],
      },
      {
        heading: "Treatment pages need confidence and clarity",
        body: [
          "A patient should be able to understand what is offered, who it is for, and what the next step is without reading through clutter.",
          "That balance of calm design and direct structure is what improves conversion without turning the site into a hard-sell funnel.",
        ],
      },
      {
        heading: "The website has to support every other growth channel",
        body: [
          "Ads, local search, referrals, and social all land on the site eventually.",
          "If the site does not reinforce trust, every other growth effort becomes more expensive.",
        ],
      },
    ],
    relatedServices: ["clinic-websites", "local-seo-gbp"],
    relatedIndustries: ["med-spas", "dermatology-clinics"],
    image: imageLaptop,
    imageShape: 2,
  },
  {
    slug: "a-practical-review-management-system-for-med-spas-and-cosmetic-practices",
    title: "A practical review management system for med spas and cosmetic practices",
    shortTitle: "Review systems for clinics",
    category: "Reviews",
    date: "2026-04-07",
    readingTime: "4 min read",
    description:
      "How clinics can build more visible trust with better review timing, lighter staff effort, and a calmer patient experience.",
    excerpt:
      "Review growth works when it is timed well, lightly handled, and connected to the patient journey. Random asks rarely produce a reliable trust signal.",
    intro: [
      "Reviews influence both perception and local visibility, but most clinics still treat them as an occasional task.",
      "The stronger approach is to make review collection part of the system, not something staff have to remember manually.",
    ],
    sections: [
      {
        heading: "Timing changes everything",
        body: [
          "The request works best when it arrives after a positive moment and before momentum disappears.",
          "Good timing improves response rate without forcing the ask.",
        ],
      },
      {
        heading: "Consistency matters more than intensity",
        body: [
          "A steady flow of well-timed review requests is more useful than a heavy burst followed by silence.",
          "That consistency is also what supports Google Business Profile over time.",
        ],
      },
      {
        heading: "Reviews should connect back to the rest of the growth system",
        body: [
          "Review visibility supports search trust, site conversion, and the confidence a patient feels before contacting the clinic.",
          "The clinic gets the most value when reviews are treated as part of reputation infrastructure, not a one-off tactic.",
        ],
      },
    ],
    relatedServices: ["review-management", "local-seo-gbp"],
    relatedIndustries: ["med-spas", "dermatology-clinics"],
    image: imageWhiteboard,
    imageShape: 0,
  },
];

export const footerNavigation = [
  {
    title: "Services",
    links: services.map((service) => ({
      title: service.shortTitle,
      href: `/services/${service.slug}`,
    })),
  },
  {
    title: "Industries",
    links: industries.map((industry) => ({
      title: industry.shortTitle,
      href: `/industries/${industry.slug}`,
    })),
  },
  {
    title: "Explore",
    links: [
      { title: "Systems", href: "/process" },
      { title: "Results", href: "/work" },
      { title: "Journal", href: "/blog" },
      { title: "Contact", href: "/contact" },
    ],
  },
];

export function getServiceBySlug(slug) {
  return services.find((service) => service.slug === slug);
}

export function getIndustryBySlug(slug) {
  return industries.find((industry) => industry.slug === slug);
}

export function getPostBySlug(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
