import Link from "next/link";
import Image from "next/image";
import { DesktopNav } from "@/components/desktop-nav";
import { MobileBookBar } from "@/components/mobile-book-bar";
import { MobileNav } from "@/components/mobile-nav";
import { site } from "@/lib/site-data";

type SiteLayoutProps = {
  children: React.ReactNode;
};

// Main menu: kept short. FAQ, Location and Privacy live in the footer.
const navItems = [
  { href: "/services", label: "Services" },
  { href: "/dive-sites", label: "Dive Sites" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/dive-sites", label: "Dive sites" },
  { href: "/locations/siquijor", label: "Location" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy notice" },
];

export function SiteLayout({ children }: SiteLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-ocean-950 pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white md:pb-0">
      <header className="sticky top-0 z-30 border-b border-white/5 bg-ocean-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[120rem] items-center justify-between gap-6 px-6 py-4 lg:px-12 xl:px-16">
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
              <p className="truncate font-display text-lg font-bold tracking-wide text-white">
                Swake
              </p>
              <p className="truncate text-sm text-slate-400">
                Freedivers Siquijor
              </p>
            </div>
          </Link>

          <DesktopNav navItems={navItems} />

          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden whitespace-nowrap rounded-full bg-action px-5 py-2 text-base font-semibold text-black transition hover:bg-action-hover md:inline-flex"
            >
              Book
            </Link>

            <MobileNav navItems={navItems} />
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="mt-10 border-t border-white/5">
        <div className="mx-auto grid max-w-[120rem] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr] lg:px-12 xl:px-16">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Image src="/Swake-05.png" alt="" width={36} height={36} className="h-9 w-9 object-contain" />
              <span className="font-display text-lg font-bold text-white">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-base leading-7 text-slate-400">{site.description}</p>
            <p className="mt-3 text-sm text-slate-500">
              {site.location.area} · Registered as {site.legalName}
            </p>
          </div>

          <nav aria-label="Footer" className="grid content-start gap-2.5 text-base">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-slate-300 transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="grid content-start gap-2.5 text-base">
            <Link href="/book" className="font-semibold text-white transition hover:text-ocean-light">
              Book online
            </Link>
            <a href={site.contact.whatsapp} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">
              WhatsApp {site.contact.phone}
            </a>
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">
              Instagram
            </a>
            <a href={site.contact.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">
              Facebook
            </a>
            <a href={`mailto:${site.contact.email}`} className="text-slate-300 transition hover:text-white">
              {site.contact.email}
            </a>
          </div>
        </div>
      </footer>

      <MobileBookBar />
    </div>
  );
}