"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/chat", label: "Chat" },
  { href: "/control", label: "Control" },
] as const;

function isActive(pathname: string, href: string) {
  if (pathname === href) return true;
  if (pathname.startsWith(href + "/")) return true;
  return false;
}

export function TopTabs() {
  const pathname = usePathname() || "/";

  return (
    <nav className="topTabs" aria-label="Primary">
      {TABS.map((t) => {
        const active = isActive(pathname, t.href);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={active ? "tab tabActive" : "tab"}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
