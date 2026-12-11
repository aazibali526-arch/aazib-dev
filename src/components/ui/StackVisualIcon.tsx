import {
  Activity,
  Braces,
  Cloud,
  FileText,
  LayoutDashboard,
  MapPin,
  Plug,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import type { StackIconKey, StackVisual } from "@/data/techStack";
import { cn } from "@/lib/utils";

const iconMap: Record<StackIconKey, LucideIcon> = {
  shopify: ShoppingBag,
  cms: FileText,
  auth: ShieldCheck,
  cloud: Cloud,
  maps: MapPin,
  api: Plug,
  mobile: Smartphone,
  store: Rocket,
  openai: Sparkles,
  groq: Zap,
  xgboost: Activity,
  pydantic: Braces,
  streamlit: LayoutDashboard,
};

interface StackVisualIconProps {
  visual: StackVisual;
  tone?: "dark" | "light";
  isActive?: boolean;
  iconSize?: number;
  className?: string;
}

/** Renders either a mapped Lucide icon or brand SVG logo tuned for dark or light surfaces. */
export function StackVisualIcon({
  visual,
  tone = "dark",
  isActive = false,
  iconSize = 18,
  className,
}: StackVisualIconProps) {
  if ("iconKey" in visual) {
    const Icon = iconMap[visual.iconKey];
    return (
      <Icon
        size={iconSize}
        strokeWidth={1.75}
        aria-hidden="true"
        className={cn(
          "transition-[color,transform] duration-300 ease-smooth",
          tone === "dark"
            ? isActive
              ? "scale-110 text-code-accent"
              : "text-on-glass/80 group-hover/tile:scale-110 group-hover/tile:text-code-accent"
            : isActive
              ? "scale-110 text-blue-600"
              : "text-blue-700 group-hover/tool:scale-110",
          className,
        )}
      />
    );
  }

  const isBrandOnDark = tone === "dark" && visual.hoverMode === "brand";
  const src =
    tone === "dark" && visual.hoverMode === "white"
      ? visual.whiteLogo
      : visual.logo;

  return (
    <Image
      src={src}
      alt=""
      width={28}
      height={28}
      unoptimized
      className={cn(
        "object-contain transition-[filter,opacity,transform] duration-300 ease-smooth",
        tone === "dark"
          ? "size-5"
          : isActive
            ? "size-6 scale-110"
            : "size-6 group-hover/tool:scale-110",
        isBrandOnDark &&
          !isActive &&
          "brightness-0 invert group-hover/tile:brightness-100 group-hover/tile:invert-0",
        tone === "dark" &&
          (isActive
            ? "scale-110 opacity-100"
            : "opacity-80 group-hover/tile:scale-110 group-hover/tile:opacity-100"),
        className,
      )}
    />
  );
}
