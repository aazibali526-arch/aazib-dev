"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavDropdown } from "@/components/layout/NavDropdown";
import {
  desktopNavLink,
  desktopNavLinkActive,
} from "@/components/layout/navStyles";
import { headerLinks } from "@/data/content";
import { isActivePath } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-2">
        {headerLinks.map((item) => {
          if ("children" in item) {
            return (
              <li key={item.label}>
                <NavDropdown group={item} pathname={pathname} />
              </li>
            );
          }

          const active = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(desktopNavLink, active && desktopNavLinkActive)}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}