import Link from "next/link";
import clsx from "clsx";
import { BsFacebook, BsTwitter, BsYoutube, BsLinkedin } from "react-icons/bs";

export const SocialMediaProfiles = [
  {
    title: "YouTube",
    href: "https://www.youtube.com/",
    icon: BsYoutube,
  },
  { title: "LinkedIn", href: "https://www.linkedin.com/", icon: BsLinkedin },
  {
    title: "Facebook",
    href: "https://www.facebook.com/",
    icon: BsFacebook,
  },
  {
    title: "X",
    href: "https://x.com/",
    icon: BsTwitter,
  },
];

const SocialMedia = ({ className, invert = false }) => {
  return (
    <ul
      role="list"
      className={clsx(
        "flex gap-x-10",
        invert ? "text-[var(--color-text-inverse)]" : "text-[var(--color-text)]",
        className
      )}
    >
      {SocialMediaProfiles.map((item) => (
        <li key={item.title}>
          <Link
            href={item.href}
            aria-label={item.title}
            className={clsx(
              "transition",
              invert
                ? "hover:text-[var(--color-warm-soft)]"
                : "hover:text-[var(--color-accent)]"
            )}
          >
            <item.icon className="h-6 w-6 fill-current" />
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default SocialMedia;
