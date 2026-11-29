import Link from "next/link";
import Image from "next/image";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { MobileNav } from "@/components/mobile-nav";
import { site } from "@/lib/site-data";

type SiteLayoutProps = {
  children: React.ReactNode;
};

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/book", label: "Book" },
  { href: "/locations/siquijor", label: "Location" },
  { href: "/dive-sites", label: "Dive Sites" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ocean-950 pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white md:pb-0">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 z-0 h-56 w-56 rounded-full bg-ocean/25 blur-[70px]"
      />

      <header className="sticky top-0 z-30 border-b border-ocean-800 bg-ocean-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <Image
              src="/Swake-05.png"
              alt="Swake Freedivers Siquijor logo"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />

            <div className="min-w-0 leading-tight">
              <p className="truncate text-base font-semibold uppercase tracking-[0.24em] text-ocean">
                Swake
              </p>
              <p className="truncate text-sm text-slate-400">
                Freedivers Siquijor
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-5 xl:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === "/book"
                    ? "text-base font-semibold text-action transition hover:text-action-hover"
                    : "text-base text-slate-300 transition hover:text-ocean"
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden whitespace-nowrap rounded-full bg-action px-5 py-2.5 text-base font-semibold md:inline-flex text-black shadow-lg shadow-action/25 transition hover:bg-action-hover"
            >
              Book Now
            </Link>

            <MobileNav navItems={navItems} />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-ocean-800 bg-ocean-950">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-base font-semibold uppercase tracking-[0.24em] text-ocean">
              {site.name}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-400">
              {site.description}
            </p>
            <p className="mt-4 text-base text-slate-400">
              Legal business name: {site.legalName}
            </p>
          </div>

          <div className="grid gap-3 text-base text-slate-300">
            <Link
              href="/book"
              className="font-semibold text-action transition hover:text-action-hover"
            >
              Book online
            </Link>
            <a
              href={site.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-ocean"
            >
              WhatsApp: {site.contact.phone}
            </a>
            <a
              href={site.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-ocean"
            >
              Instagram
            </a>
            <a
              href={site.contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-ocean"
            >
              Facebook
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="transition hover:text-ocean"
            >
              {site.contact.email}
            </a>
            <p className="text-slate-400">{site.location.area}</p>
          </div>
        </div>
      </footer>

      <MobileBookBar />
    </div>
  );
}
