export const siteConfig = {
  name: "Ahmad Agency",
  url: "https://ahmadagency.com",
  description:
    "Growth systems for aesthetic clinics: better websites, faster follow-up, stronger local trust, more booked consultations.",
  ogImage: "/agency.PNG",
  creator: "@ahmadagency",
  socials: [
    "https://www.youtube.com/",
    "https://www.linkedin.com/",
    "https://www.facebook.com/",
    "https://x.com/",
  ],
};

export function absoluteUrl(path = "/") {
  try {
    return new URL(path, siteConfig.url).toString();
  } catch {
    return siteConfig.url;
  }
}

export function constructMetadata({
  title = siteConfig.name,
  description = siteConfig.description,
  image = siteConfig.ogImage,
  icons = "/favicon.ico",
  canonical = "/",
  noIndex = false,
  keywords = [],
  openGraphType = "website",
}) {
  const resolvedTitle =
    typeof title === "string" ? title : title?.default ?? siteConfig.name;
  const canonicalUrl = absoluteUrl(canonical);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: openGraphType,
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
      images: [
        {
          url: image,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image],
      creator: siteConfig.creator,
    },
    icons,
    metadataBase: new URL(siteConfig.url),
    themeColor: "#F7F3EE",
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
