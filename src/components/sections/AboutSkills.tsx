import { Reveal } from "@/components/shared/Reveal";
import { Section } from "@/components/shared/Section";
import { SectionIntro } from "@/components/shared/SectionIntro";
import { Chip } from "@/components/ui/Chip";
import { techSection, type AboutPage } from "@/data/content";

export function AboutSkills({ intro }: AboutPage["skills"]) {
  return (
    <Section id="expertise" label="Skills" background="alt">
      <SectionIntro {...intro} />
      <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-white shadow-card">
        {techSection.categories.map((category, index) => (
          <li key={category.name}>
            <Reveal delay={(index % 4) * 60}>
              <div className="group relative grid gap-3 px-5 py-5 transition-colors duration-300 ease-smooth before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:origin-top before:scale-y-0 before:bg-blue-600 before:transition-transform before:duration-500 before:ease-smooth hover:bg-surface-50 hover:before:scale-y-100 md:px-6 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-8">
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-tag text-sm text-slate-600 transition-colors duration-300 ease-smooth group-hover:text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-[1.3] text-ink-900 md:text-xl">
                    {category.name}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2 lg:col-span-8">
                  {category.items.map((item) => (
                    <li key={item.name}>
                      <Chip>{item.name}</Chip>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}