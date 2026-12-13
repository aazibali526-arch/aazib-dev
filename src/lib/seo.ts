import type { Metadata } from "next";
import { site } from "@/data/site";

/** Parses NEXT_PUBLIC_SITE_URL safely so malformed env values never crash startup. */
function parseSiteUrl(rawUrl?: string): URL | undefined {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return undefined;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export const siteUrl = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const defaultMetadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export interface PageSeoInput {
  title: Metadata["title"];
  description: string;
  path: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: PageSeoInput): Metadata {
  const resolvedTitle =
    typeof title === "string"
      ? `${title} | ${site.name}`
      : title && typeof title === "object" && "absolute" in title
        ? title.absolute
        : `${site.name} | ${site.role}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: resolvedTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
    },
  };
}