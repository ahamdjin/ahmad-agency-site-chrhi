export function constructMetadata({
  title = "Ahmad Agency",
  description = "Growth systems for aesthetic and elective clinics.",
  image = "/agency.PNG",
  icons = "/favicon.ico",
  noIndex = false,
}) {
  const resolvedTitle =
    typeof title === "string" ? title : title?.default ?? "Ahmad Agency";
  return {
    title,
    description,
    openGraph: {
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
      creator: "@ahmadagency",
    },
    icons,
    metadataBase: new URL("https://ahmadagency.com"),
    themeColor: "#F7F3EE",
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
