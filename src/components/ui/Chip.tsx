import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ChipTone = "default" | "accent" | "soft";

interface ChipProps {
  children: ReactNode;
  tone?: ChipTone;
  className?: string;
}

const tones: Record<ChipTone, string> = {
  default: "border-border-strong bg-surface-100 text-blue-700",
  accent: "border-blue-600 bg-blue-600 text-white",
  soft: "border-blue-600 bg-white text-blue-700",
};

export function Chip({ children, tone = "default", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border px-3 py-1 font-mono text-[13px] font-medium leading-[1.4]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}