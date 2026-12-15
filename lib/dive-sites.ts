// ─────────────────────────────────────────────────────────────────────────────
// DIVE SITES: edit this list to add sites, photos, and descriptions.
// The Dive Sites page (/dive-sites) is built from it.
//
// Each site looks like this:
//
//   {
//     slug: "sawang-point",          // short id: lowercase, dashes, no spaces.
//                                    // Photos live in public/images/dive-sites/<slug>/
//     name: "Sawang Point",          // shown on the page
//     season: "amihan",              // "amihan" or "habagat"
//     maps: "https://maps.app.goo.gl/…",   // Google Maps → Share → Copy link
//     description: "",               // optional: a sentence or two
//     land: ["land-1.webp"],         // photos from land (first one is the cover)
//     underwater: ["uw-1.webp", "uw-2.webp"],
//   },
//
// To add photos, run (from the project folder):
//   python3 scripts/add_dive_site_photos.py <slug> land       ~/Downloads/photo1.HEIC
//   python3 scripts/add_dive_site_photos.py <slug> underwater ~/Downloads/a.jpg ~/Downloads/b.jpg
// It converts them and prints the exact file names to paste into `land` / `underwater`.
//
// Rules: text in "double quotes", a comma after every item, keep the [ ] and { }.
// ─────────────────────────────────────────────────────────────────────────────

export type Season = "amihan" | "habagat";

export type DiveSite = {
  slug: string;
  name: string;
  season: Season;
  maps: string;
  description?: string;
  land: string[];
  underwater: string[];
};

export const seasons: Record<Season, { title: string; months: string; intro: string }> = {
  amihan: {
    title: "Amihan season",
    months: "Northeast monsoon · roughly November to March",
    intro: "Sites we usually dive while the northeast winds (Amihan) blow.",
  },
  habagat: {
    title: "Habagat season",
    months: "Southwest monsoon · roughly June to September",
    intro: "Sites we usually dive while the southwest winds (Habagat) blow.",
  },
};

// Optional overview map with every site pinned (e.g. a Google My Maps embed link).
// Leave empty ("") to hide the map.
export const OVERVIEW_MAP_EMBED = "";

export const diveSites: DiveSite[] = [
  // ── Amihan ────────────────────────────────────────────────────────────────
  {
    slug: "sawang-point",
    name: "Sawang Point",
    season: "amihan",
    maps: "https://maps.app.goo.gl/uoKhbPfSoLyqvt8C8",
    land: [],
    underwater: [],
  },
  {
    slug: "maite-marine-sanctuary",
    name: "Maite Marine Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/3UojD8PKdVMeZFbw6",
    land: [],
    underwater: [],
  },
  {
    slug: "tubod-marine-sanctuary",
    name: "Tubod Marine Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/gAu2aGpsMRWzTv2n8",
    land: [],
    underwater: [],
  },
  {
    slug: "cabacungan-cave",
    name: "Cabacungan Cave · Cangmunag Marine Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/CPzLeNCfhM16SGJ3A",
    land: [],
    underwater: [],
  },
  {
    slug: "paliton-marine-sanctuary",
    name: "Paliton Marine Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/vBmj8kydjCbM6dRp8",
    land: [],
    underwater: [],
  },
  {
    slug: "sandugan-sanctuary",
    name: "Sandugan Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/jgE2D6dyBanayFyG8",
    land: ["land-1.webp", "land-2.webp", "land-3.webp", "land-4.webp"],
    underwater: [],
  },
  {
    slug: "olang-marine-sanctuary",
    name: "Olang Marine Sanctuary",
    season: "amihan",
    maps: "https://maps.app.goo.gl/sXNNYtN3Nr5Jg2mn8",
    land: ["land-1.webp", "land-2.webp", "land-3.webp", "land-4.webp", "land-5.webp", "land-6.webp"],
    underwater: [],
  },

  // ── Habagat ───────────────────────────────────────────────────────────────
  {
    slug: "dumanhog-cubes",
    name: "Dumanhog Cubes",
    season: "habagat",
    maps: "https://maps.app.goo.gl/6kjt4LUzG3pGvSYg7",
    land: [],
    underwater: [],
  },
  {
    slug: "caticugan-marine-sanctuary",
    name: "Caticugan Marine Sanctuary",
    season: "habagat",
    maps: "https://maps.app.goo.gl/EcMNbpW6NVHovbiZ8",
    land: [],
    underwater: [],
  },
  {
    slug: "tulapos-marine-sanctuary",
    name: "Tulapos Marine Sanctuary",
    season: "habagat",
    maps: "https://maps.app.goo.gl/MS4Bx9RsFfDBueV6A",
    land: [],
    underwater: [],
  },
  {
    slug: "liloan-cave",
    name: "Liloan Cave",
    season: "habagat",
    maps: "https://maps.app.goo.gl/gJvnjfGbDzJVgdZbA",
    land: [],
    underwater: [],
  },
];

export function sitePhoto(site: DiveSite, file: string) {
  return `/images/dive-sites/${site.slug}/${file}`;
}
