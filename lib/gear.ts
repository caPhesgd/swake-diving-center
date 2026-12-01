// Gear rental rates (per day). Edit prices here: the services pages and the
// booking form both read this list.

export type GearRate = { label: string; price: number; note?: string };

export const FIN_OPTIONS = {
  plastic: { label: "Plastic fins", price: 350 },
  fiberglass: { label: "Fiberglass fins", price: 500 },
  carbon: { label: "Carbon-fiber fins", price: 600 },
} as const satisfies Record<string, GearRate>;

export const MASK_OPTIONS = {
  standard: { label: "Mask & snorkel", price: 150 },
  graded: { label: "Graded mask & snorkel", price: 250, note: "prescription lenses" },
} as const satisfies Record<string, GearRate>;

export const WEIGHT_BELT: GearRate = { label: "Weight belt + 1 kg lead", price: 150 };

export type FinType = keyof typeof FIN_OPTIONS;
export type MaskType = keyof typeof MASK_OPTIONS;
export const FIN_TYPES = Object.keys(FIN_OPTIONS) as FinType[];
export const MASK_TYPES = Object.keys(MASK_OPTIONS) as MaskType[];

// Full price list, in the order shown on the site.
export const GEAR_RATES: GearRate[] = [
  MASK_OPTIONS.standard,
  MASK_OPTIONS.graded,
  FIN_OPTIONS.plastic,
  FIN_OPTIONS.fiberglass,
  FIN_OPTIONS.carbon,
  WEIGHT_BELT,
];

export type GearChoice = { fins: FinType | ""; mask: MaskType | ""; weightBelt: boolean; service?: string };

// The Intro to Freediving fee includes a standard mask & snorkel and plastic fins.
export const INTRO_SERVICE = "Intro to Freediving";
const includedFor = (g: GearChoice, item: GearRate) =>
  g.service === INTRO_SERVICE && (item === MASK_OPTIONS.standard || item === FIN_OPTIONS.plastic);

// What one participant rents, with prices (₱0 and "included" for gear in the Intro fee).
export function gearItems(g: GearChoice): GearRate[] {
  return [
    g.mask ? MASK_OPTIONS[g.mask] : null,
    g.fins ? FIN_OPTIONS[g.fins] : null,
    g.weightBelt ? WEIGHT_BELT : null,
  ]
    .filter((x): x is GearRate => x !== null)
    .map((item) => (includedFor(g, item) ? { ...item, price: 0, note: "included" } : item));
}

export const gearPerDay = (g: GearChoice) => gearItems(g).reduce((sum, i) => sum + i.price, 0);
