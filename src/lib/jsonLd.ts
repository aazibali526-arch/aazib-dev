import { site as contentSite } from "@/data/content";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/seo";

const origin = siteUrl ? siteUrl.toString().replace(/\/$/, "") : undefined;

function toUrl(path: string): string {
  return origin ? `${origin}${path}` : path;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toUrl(item.path),
    })),
  };
}

export function homeJsonLd(description: string) {
  const sameAs = [
    ...contentSite.socials.map((item) => item.href),
    site.github,
  ];

  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      description: site.positioning,
      url: toUrl("/"),
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Islamabad",
        addressCountry: "PK",
      },
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      description,
      url: toUrl("/"),
    },
  ];
}

export function serviceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: toUrl(`/services/${slug}`),
    areaServed: "Worldwide",
    provider: {
      "@type": "Person",
      name: site.name,
      url: toUrl("/"),
    },
  };
}
