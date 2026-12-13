import type { Metadata } from "next";
import { JsonLd } from "@/components/shared/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { privacyPage, type PrivacySection } from "@/data/content";
import { breadcrumbJsonLd } from "@/lib/jsonLd";

export const metadata: Metadata = privacyPage.metadata;

function PolicySection({ section }: { section: PrivacySection }) {
  return (
    <section
      id={section.id}
      className="scroll-mt-28 rounded-card border border-border bg-white p-5 shadow-card md:p-8"
    >
      <h2 className="font-display text-xl font-semibold leading-tight text-ink-900 md:text-2xl">
        {section.title}
      </h2>

      {section.paragraphs?.length ? (
        <div className="mt-4 flex flex-col gap-3">
          {section.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="font-body text-sm leading-[1.75] text-slate-600 md:text-base"
            >
              {paragraph}
            </p>
          ))}
        </div>
      ) : null}

      {section.items?.length ? (
        <ul className="mt-4 flex flex-col gap-3">
          {section.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 font-body text-sm leading-[1.75] text-slate-600 md:text-base"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-circle bg-blue-600"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <section className="hero flex min-h-[420px] flex-col justify-end px-5 pb-12 pt-28 md:min-h-[480px] md:px-8 md:pb-16 md:pt-36 lg:px-10">
        <div className="mx-auto flex w-full max-w-300 flex-col items-start">
          {privacyPage.hero.eyebrow ? (
            <Eyebrow>{privacyPage.hero.eyebrow}</Eyebrow>
          ) : null}
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-surface-50 md:text-[56px] lg:text-[64px]">
            {privacyPage.hero.title}
          </h1>
          {privacyPage.hero.lead ? (
            <p className="mt-4 max-w-2xl font-body text-base leading-[1.6] text-surface-50 md:text-lg">
              {privacyPage.hero.lead}
            </p>
          ) : null}
        </div>
      </section>

      <section
        aria-label="Privacy policy"
        className="px-5 py-12 md:px-8 md:py-16 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-300 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-card border border-border bg-surface-100 p-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
                On this page
              </p>
              <nav aria-label="Privacy policy sections" className="mt-3">
                <ul className="flex flex-col">
                  {privacyPage.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="inline-flex min-h-8 items-center text-sm leading-snug text-slate-600 transition-colors duration-300 hover:text-blue-600"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <article className="flex min-w-0 flex-col gap-6">
            <div className="flex flex-col gap-2 border-b border-border pb-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-blue-600">
                Effective date
              </p>
              <p className="font-display text-base font-semibold text-ink-900">
                {privacyPage.effectiveDate}
              </p>
            </div>

            <div className="rounded-card border border-border bg-surface-100 p-5 md:p-8">
              {privacyPage.introduction.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 first:mt-0 font-body text-sm leading-[1.75] text-slate-600 md:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {privacyPage.sections.map((section) => (
              <PolicySection key={section.id} section={section} />
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
