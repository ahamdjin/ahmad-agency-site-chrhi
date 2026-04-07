import { blogPosts, industries, services } from "@/content/site-content";
import { absoluteUrl } from "@/config/site";

export default function sitemap() {
  const staticRoutes = [
    "/",
    "/about",
    "/blog",
    "/contact",
    "/industries",
    "/process",
    "/services",
    "/work",
  ];

  const dynamicRoutes = [
    ...services.map((service) => `/services/${service.slug}`),
    ...industries.map((industry) => `/industries/${industry.slug}`),
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
  }));
}
