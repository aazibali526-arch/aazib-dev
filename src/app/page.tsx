import { CodeWindow } from "@/components/sections/CodeWindow";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TechCarousel } from "@/components/sections/TechCarousel";
import { Testimonials } from "@/components/sections/Testimonials";
import { Work } from "@/components/sections/Work";
import { contactPage, homeHero } from "@/data/content";

export default function Home() {
  return (
    <main>
      <Hero {...homeHero} visual={<CodeWindow />} />
      <Services />
      <TechCarousel />
      <Work />
      <Process />
      <Testimonials />
      <Industries />
      <ContactFormSection {...contactPage.formSection} />
    </main>
  );
}