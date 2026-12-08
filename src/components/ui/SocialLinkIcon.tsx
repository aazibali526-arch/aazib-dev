import type { ReactNode } from "react";
import type { SocialNetwork } from "@/data/content";
import { cn } from "@/lib/utils";

const glyphs: Record<SocialNetwork, ReactNode> = {
  instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};

interface SocialLinkIconProps {
  network: SocialNetwork;
  label: string;
  href: string;
  className?: string;
}

export function SocialLinkIcon({
  network,
  label,
  href,
  className,
}: SocialLinkIconProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-btn border-2 border-blue-600 text-blue-600 transition-colors duration-300 ease-smooth hover:bg-blue-600 hover:text-white",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        {glyphs[network]}
      </svg>
    </a>
  );
}