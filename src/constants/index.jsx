import { SocialMediaProfiles } from "@/components/SocialMedia";

export const navigation = [
  {
    title: "Explore",
    links: [
      { title: "Systems", href: "/process" },
      { title: "Results", href: "/work" },
      { title: "About", href: "/about" },
      { title: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Focus",
    links: [
      { title: "Med spas", href: "/process" },
      { title: "Cosmetic dentistry", href: "/process" },
      { title: "Dermatology", href: "/process" },
    ],
  },
  {
    title: "Connect",
    links: SocialMediaProfiles,
  },
];
