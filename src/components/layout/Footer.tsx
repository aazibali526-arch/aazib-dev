import { Coffee, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SocialLinkIcon } from "@/components/ui/SocialLinkIcon";
import { footerLinks, privacyLink, site, type NavLink } from "@/data/content";
import { cn } from "@/lib/utils";

const headingClass =
  "font-display text-lg font-semibold leading-snug text-surface-50";

const linkClass =
  "inline-flex min-h-8 items-center font-body text-sm font-normal leading-normal text-code-text transition-colors duration-300 ease-smooth hover:text-code-accent focus-visible:outline-white";

const metaClass = "font-mono text-[13px] font-normal leading-normal text-code-title";

interface FooterGroupProps {
  title: string;
  label: string;
  links: NavLink[];
}

function FooterGroup({ title, label, links }: FooterGroupProps) {
  return (
    <div className="flex flex-col gap-3">
      <h2 className={headingClass}>{title}</h2>
      <nav aria-label={label}>
        <ul className="flex flex-col">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export function Footer() {
  const phoneHref = `tel:${site.phone.replace(/\s/g, "")}`;

  return (
    <footer className="mt-auto flex min-h-svh flex-col bg-ink-950 px-5 pb-6 pt-12 text-code-text md:px-8 md:pb-8 md:pt-16 lg:px-10">
      <div className="mx-auto flex w-full max-w-300 flex-1 flex-col">
        <div className="flex flex-1 items-center py-12 md:py-16">
          <div className="grid w-full gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="flex flex-col gap-6 lg:col-span-5 lg:pr-8">
              <Image
                src="/images/logo-header.png"
                alt="Aazib"
                width={648}
                height={192}
                className="h-16 w-auto self-start md:h-20 lg:h-24"
              />
              <p className="max-w-md font-body text-sm font-normal leading-normal text-code-text">
                {site.positioning}
              </p>
              {site.socials.length > 0 ? (
                <ul aria-label="Social links" className="flex flex-wrap items-center gap-3">
                  {site.socials.map((social) => (
                    <li key={social.network}>
                      <SocialLinkIcon
                        tone="dark"
                        network={social.network}
                        label={social.label}
                        href={social.href}
                      />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="grid gap-8 md:grid-cols-3 lg:col-span-7">
              <FooterGroup
                title="Pages"
                label="Footer pages"
                links={footerLinks.pages}
              />
              <FooterGroup
                title="Services"
                label="Footer services"
                links={footerLinks.services}
              />
              <div className="flex flex-col gap-3">
                <h2 className={headingClass}>Contact</h2>
                <address className="flex flex-col not-italic">
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    <Mail
                      aria-hidden="true"
                      strokeWidth={2}
                      className="mr-2 size-4 shrink-0"
                    />
                    {site.email}
                  </a>
                  <a href={phoneHref} className={linkClass}>
                    <Phone
                      aria-hidden="true"
                      strokeWidth={2}
                      className="mr-2 size-4 shrink-0"
                    />
                    {site.phone}
                  </a>
                  <p className="inline-flex min-h-8 items-center font-body text-sm font-normal leading-normal text-code-text">
                    <MapPin
                      aria-hidden="true"
                      strokeWidth={2}
                      className="mr-2 size-4 shrink-0"
                    />
                    {site.location}
                  </p>
                </address>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-code-border pt-6 text-center lg:flex-row lg:justify-between lg:text-left">
          <p className={metaClass}>
            Built with {site.builtWith.join(", ")} and a lot of coffee.
            <Coffee
              aria-hidden="true"
              strokeWidth={2}
              className="ml-2 inline-block size-4 align-text-bottom"
            />
          </p>
          <div className="flex flex-col items-center gap-1 md:flex-row md:flex-wrap md:justify-center md:gap-x-4 lg:justify-end">
            <p className={metaClass}>
              © {site.copyrightYear} {site.name}. All rights reserved.
            </p>
            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-code-border md:block"
            />
            <Link
              href={privacyLink.href}
              className={cn(
                metaClass,
                "inline-flex min-h-8 items-center transition-colors duration-300 ease-smooth hover:text-code-accent focus-visible:outline-white",
              )}
            >
              {privacyLink.label}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}