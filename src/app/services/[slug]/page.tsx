import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FaqList } from "@/components/sections/FaqList";
import { PageCta } from "@/components/sections/PageCta";
import { PageHero } from "@/components/sections/PageHero";
import { Process } from "@/components/sections/Process";
import { ServiceCapabilities } from "@/components/sections/ServiceCapabilities";
import { ServiceStack } from "@/components/sections/ServiceStack";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import {
  getServiceDetailPage,
  serviceDetailPages,
} from "@/data/serviceDetails";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return serviceDetailPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getServiceDetailPage(slug);

  return page ? page.metadata : {};
}

async function ServiceDetail({ params }: ServicePageProps) {
  const { slug } = await params;
  const page = getServiceDetailPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <main>
      <PageHero {...page.hero} />
      <ServiceCapabilities {...page.capabilities} />
      <ServiceStack {...page.stack} motif={page.motif} />
      <Process />
      <Section label="Frequently asked questions" background="alt">
        <SectionIntro {...page.faq.intro} />
        <FaqList categories={[page.faq.category]} />
      </Section>
      <PageCta {...page.cta} />
    </main>
  );
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<main className="min-h-dvh" />}>
      <ServiceDetail params={params} />
    </Suspense>
  );
}