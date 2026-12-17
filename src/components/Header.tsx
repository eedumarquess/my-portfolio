"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  getHomePath,
  getLocaleFromPathname,
  getLocalizedPath,
  siteCopy,
} from "@/lib/site-content";

export function Header() {
  const pathname = usePathname() ?? "/";
  const locale = getLocaleFromPathname(pathname);
  const copy = siteCopy[locale];

  return (
    <header className="page-width flex items-center justify-between py-6">
      <Link
        href={getHomePath(locale)}
        aria-label={copy.navigation.brandAriaLabel}
        className="font-semibold hover:text-[var(--accent)]"
      >
        {copy.home.name}
      </Link>

      <nav aria-label={copy.navigation.languageLabel} className="flex gap-3 text-sm">
        {copy.navigation.languageOptions.map((option) => {
          const isActive = option.locale === locale;

          return (
            <Link
              key={option.locale}
              href={getLocalizedPath(pathname, option.locale)}
              aria-label={`${copy.navigation.languageLabel}: ${option.label}`}
              aria-current={isActive ? "true" : undefined}
              className={
                isActive
                  ? "font-semibold text-[var(--foreground)]"
                  : "text-[var(--muted)] hover:text-[var(--accent)]"
              }
            >
              {option.shortLabel}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
