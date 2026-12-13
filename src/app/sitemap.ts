import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { caseStudySlugs } from "@/lib/projects";

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/faqs",
  "/contact",
  "/schedule",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const routes = [
    ...staticRoutes,
    ...caseStudySlugs().map((slug) => `/portfolio/${slug}`),
  ];

  return routes.map((route) => ({ url: new URL(route, siteUrl).toString() }));
}