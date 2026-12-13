import type { MetadataRoute } from "next";
import { serviceDetailPages } from "@/data/serviceDetails";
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
    ...serviceDetailPages.map(({ slug }) => `/services/${slug}`),
    ...caseStudySlugs().map((slug) => `/portfolio/${slug}`),
  ];

  return routes.map((route) => ({ url: new URL(route, siteUrl).toString() }));
}