"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
};

export function DesktopNav({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav className="hidden items-center gap-5 xl:flex">
      {navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={
              active
                ? "text-base font-semibold text-action transition hover:text-action-hover"
                : "text-base text-slate-300 transition hover:text-ocean"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}