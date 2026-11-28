"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type NavItem = {
  href: string;
  label: string;
};

type MobileNavProps = {
  navItems: NavItem[];
};

export function MobileNav({ navItems }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ocean-800"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
      >
        <span className="relative block h-4 w-5">
          <span
            className={`absolute left-0 top-0 block h-0.5 w-5 bg-white transition duration-200 ${
              open ? "translate-y-[0.4375rem] rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-0 top-[0.4375rem] block h-0.5 w-5 bg-white transition duration-200 ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 top-[0.875rem] block h-0.5 w-5 bg-white transition duration-200 ${
              open ? "-translate-y-[0.4375rem] -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      {open ? (
        <div
          id="mobile-nav-panel"
          className="fixed inset-x-0 top-[calc(100%+1px)] z-40 border-b border-ocean-800 bg-ocean-950"
        >
          <nav className="flex flex-col px-6 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`border-b border-ocean-800/60 py-3 text-lg font-medium transition ${
                  item.href === "/book"
                    ? "font-semibold text-action hover:text-action-hover"
                    : "text-slate-200 hover:text-ocean"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-action px-4 py-3 text-center text-base font-semibold text-black transition hover:bg-action-hover"
            >
              Book Now
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
