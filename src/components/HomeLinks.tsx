import Link from "next/link";
import { getHomeLinks, type Locale } from "@/lib/site-content";

const className = "underline underline-offset-4 hover:text-[var(--accent)]";

export function HomeLinks({ locale }: { locale: Locale }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2" role="list">
      {getHomeLinks(locale).map(({ key, label, href, external }) => (
        <li key={key}>
          {external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {label}
            </a>
          ) : (
            <Link href={href} className={className}>
              {label}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
