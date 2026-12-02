"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, MouseEvent, PointerEvent } from "react";
import {
  desktopNavLink,
  desktopNavLinkActive,
  dropdownItem,
  dropdownItemActive,
} from "@/components/layout/navStyles";
import type { NavGroup } from "@/data/content";
import { isActivePath } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface NavDropdownProps {
  group: NavGroup;
  pathname: string;
}

export function NavDropdown({ group, pathname }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const mouseInside = useRef(false);
  const menuId = useId();
  const active = group.href
    ? isActivePath(pathname, group.href)
    : group.children.some((child) => isActivePath(pathname, child.href, true));
  const highlighted = active || open;

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: Event) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function handlePointerEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    mouseInside.current = true;
    setOpen(true);
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    mouseInside.current = false;
    setOpen(false);
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (mouseInside.current && event.detail > 0) return;
    setOpen((value) => !value);
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setOpen(false);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    buttonRef.current?.focus();
  }

  const chevron = (
    <ChevronDown
      aria-hidden="true"
      strokeWidth={2}
      className={cn(
        "size-4 transition-transform duration-300 ease-smooth",
        open && "rotate-180",
      )}
    />
  );

  return (
    <div
      ref={rootRef}
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {group.href ? (
        <div className="flex items-center">
          <Link
            href={group.href}
            aria-current={pathname === group.href ? "page" : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              desktopNavLink,
              "pr-0.5 after:right-0.5",
              highlighted && desktopNavLinkActive,
            )}
          >
            {group.label}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={`${group.label} menu`}
            onClick={handleClick}
            className={cn(
              "flex min-h-11 w-7 items-center justify-center text-surface-50 transition-colors duration-300 ease-smooth hover:text-white focus-visible:outline-white",
              highlighted && "text-white",
            )}
          >
            {chevron}
          </button>
        </div>
      ) : (
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={handleClick}
          className={cn(
            desktopNavLink,
            "gap-1.5",
            highlighted && desktopNavLinkActive,
          )}
        >
          {group.label}
          {chevron}
        </button>
      )}

      <div
        className={cn(
          "absolute left-0 top-full pt-6 transition-[opacity,transform,visibility] duration-300 ease-smooth",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-1 opacity-0",
        )}
      >
        <ul
          id={menuId}
          className="flex w-max min-w-64 flex-col gap-1 rounded-card border border-glass-eyebrow-border bg-blue-900 p-2 shadow-card-hover"
        >
          {group.children.map((child) => {
            const childActive = isActivePath(pathname, child.href, true);
            return (
              <li key={child.href}>
                <Link
                  href={child.href}
                  aria-current={childActive ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(dropdownItem, childActive && dropdownItemActive)}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}