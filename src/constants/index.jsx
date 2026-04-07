import { SocialMediaProfiles } from "@/components/SocialMedia";
import { footerNavigation } from "@/content/site-content";

export const navigation = [
  ...footerNavigation,
  {
    title: "Connect",
    links: SocialMediaProfiles,
  },
];
