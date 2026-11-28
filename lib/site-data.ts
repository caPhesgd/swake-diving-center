export type ServiceSummary = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  priceLabel: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  gallery: string[];
};

export type TeamMember = {
  name: string;
  role: string;
  certification?: string;
  bio: string;
  image?: string;
};

export type CourseCard = {
  title: string;
  duration: string;
  price: string;
  summary: string;
  prerequisites: string[];
  courseRequirements: string[];
  highlights: string[];
  note?: string;
  gallery: string[];
};

export type IntroDetails = {
  title: string;
  duration: string;
  schedule: string;
  price: string;
  summary: string;
  audience: string[];
  inclusions: string[];
  exclusions: string[];
  notes: string[];
  gallery: string[];
};

export type FundiveDetails = {
  title: string;
  price: string;
  summary: string;
  schedule: string;
  minRequirement: string;
  inclusions: string[];
  exclusions: string[];
  transportAddOns: string[];
  notes: string[];
  gallery: string[];
};

export type LineTrainingDetails = {
  title: string;
  price: string;
  summary: string;
  schedule: string;
  minRequirement: string;
  rates: string[];
  inclusions: string[];
  exclusions: string[];
  notes: string[];
  gallery: string[];
};

const contact = {
  phone: "+63 906 629 3634",
  email: "swakefreediver@gmail.com",
  whatsapp: "https://api.whatsapp.com/send?phone=639066293634",
  instagram: "https://www.instagram.com/direct/t/17842367781054987/",
  facebook: "https://www.messenger.com/t/115348667850263",
};

const contactColors: Record<string, string> = {
  WhatsApp: "text-[#25D366]",
  Instagram: "text-[#E4405F]",
  Facebook: "text-[#1877F2]",
  Email: "text-slate-300",
};

export const site = {
  name: "Swake Freedivers Siquijor",
  description:
    "Freediving in Siquijor for first-timers and experienced divers.",
  legalName: "Swake Diving Center",
  baseUrl: "https://swakefreedivers.com",
  contact,
  contactLinks: [
    { label: "WhatsApp", href: contact.whatsapp },
    { label: "Instagram", href: contact.instagram },
    { label: "Facebook", href: contact.facebook },
    { label: "Email", href: `mailto:${contact.email}` },
  ],
  location: {
    area: "Sitio Sawang, Brgy. Tubod, San Juan, Siquijor",
    province: "Siquijor, Philippines",
    note: "Exact dive sites depend on conditions for the day.",
  },
  trustPoints: [
    "Calm, unhurried sessions.",
    "Planned around actual sea conditions and diver level.",
    "Sessions suitable for first-timers, returning divers, and progressing students.",
    "Progression not rushed but kept steady.",
  ],
};

export const faqs = [
  {
    question: "Do I need experience to join?",
    answer:
      "No. Intro sessions are designed for first-timers, while training and guided dives are for divers with prior experience.",
  },
  {
    question: "How do you choose dive sites?",
    answer:
      "Sites are selected based on conditions, safety, visibility, currents, and the diver's level.",
  },
  {
    question: "How do I book?",
    answer:
      "Send a message through WhatsApp, Instagram, Facebook, or email to confirm availability and session details.",
  },
];

export const services: ServiceSummary[] = [
  {
    slug: "intro-to-freediving",
    title: "Introduction to Freediving",
    shortTitle: "Intro to Freediving",
    summary:
      "A one-day first-timer experience covering essential theory, breathing practice, and a supervised open-water session.",
    priceLabel: "₱2,500",
    ctaLabel: "View Intro",
    href: "/services/intro-to-freediving",
    image: "/images/intro/01.webp",
    imageAlt: "Intro to freediving session in Siquijor",
    gallery: [
      "/images/intro/02.webp",
      "/images/intro/03.webp",
      "/images/intro/04.webp",
      "/images/intro/05.webp",
      "/images/intro/01.webp",
      "/images/intro/06.webp",
    ],
  },
  {
    slug: "fundive-with-guide",
    title: "Siquijor Fundive with Guide",
    shortTitle: "Fundive with Guide",
    summary:
      "Guided fundives for guests who already completed an intro class and want to explore up to two sites with local guidance.",
    priceLabel: "₱1,500 / pax",
    ctaLabel: "View Fundive",
    href: "/services/fundive-with-guide",
    image: "/images/fundive/01.webp",
    imageAlt: "Guided fundive in Siquijor",
    gallery: [
      "/images/fundive/01.webp",
      "/images/fundive/02.webp",
      "/images/fundive/03.webp",
      "/images/fundive/04.webp",
      "/images/fundive/05.webp",
      "/images/fundive/06.webp",
      "/images/fundive/07.webp",
      "/images/fundive/08.webp",
      "/images/fundive/09.webp",
      "/images/fundive/10.webp",
      "/images/fundive/11.webp",
      "/images/fundive/12.webp",
      "/images/fundive/13.webp",
      "/images/fundive/14.webp",
    ],
  },
  {
    slug: "line-training",
    title: "Line Training Package",
    shortTitle: "Line Training",
    summary:
      "Technique-focused training with pre-dive planning, supervised line dives, and post-dive feedback for progressing divers.",
    priceLabel: "₱1,500–₱2,500",
    ctaLabel: "View Training",
    href: "/services/line-training",
    image: "/images/line-training/01.webp",
    imageAlt: "Freediving line training session",
    gallery: [
      "/images/line-training/01.webp",
      "/images/line-training/02.webp",
      "/images/line-training/03.webp",
      "/images/line-training/04.webp",
      "/images/line-training/05.webp",
      "/images/line-training/06.webp",
    ],
  },
  {
    slug: "courses",
    title: "Molchanovs Certification Courses",
    shortTitle: "Courses",
    summary:
      "Structured Wave 1 - 3 training for divers building a safer foundation, better technique, and more depth comfort.",
    priceLabel: "Wave 1 - 3",
    ctaLabel: "View Courses",
    href: "/services/courses",
    image: "/images/courses/01.webp",
    imageAlt: "Freediving course session in Siquijor",
    gallery: [],
  },
];

export const courseCards: CourseCard[] = [
  {
    title: "Molchanovs Wave 1",
    duration: "2–3 days",
    price: "Contact for current rate",
    summary:
      "Entry-level certification focused on safety, equalization, open-water technique, and a stable foundation.",
    prerequisites: [
      "Comfortable in the water",
      "Able to swim confidently",
      "Suitable for beginners and early-stage divers",
    ],
    courseRequirements: [
      "STA 1'30",
      "DYNB 30m",
      "CWTB & FIM 12 - 20m",
      "CWTB Buddying 6 - 10m",
      "CWTB Rescue 6 - 10m",
    ],
    highlights: [
      "Breathing and relaxation basics",
      "Equalization foundations",
      "Static, dynamic, and depth sessions",
      "Safety procedures and buddy work",
    ],
    note:
      "Exact structure depends on conditions, student pace, and certification standards.",
    gallery: [
      "/images/courses/02.webp",
    ],
  },
  {
    title: "Molchanovs Wave 2",
    duration: "3-4 days",
    price: "Contact for current rate",
    summary:
      "Intermediate freediving course for divers ready to refine technique, improve efficiency, and build deeper confidence.",
    prerequisites: [
      "Wave 1 or equivalent certification",
      "Comfort with previous depth training",
      "Good equalization control",
    ],
    courseRequirements: [
      "STA 2'30",
      "DYNB 50m",
      "DNF 35m",
      "CWTB & FIM 24 - 30m",
      "CNF 15m",
      "CWTB Buddying 10 - 15m",
      "CWTB Rescue 10 - 15m",
    ],
    highlights: [
      "Technique refinement",
      "Rescue and safety progression",
      "Depth-specific coaching",
      "Structured performance feedback",
      "Transition recreational divers into autonomous",
    ],
    note:
      "Best suited to divers who already have a solid foundation and want guided progression.",
    gallery: [
       "/images/courses/03.webp", 
    ],
  },
  {
    title: "Molchanovs Wave 3",
    duration: "4-5 days",
    price: "Contact for current rate",
    summary:
      "Advanced/Master freediving certification course covering advanced equalization, open-water techniques, and a resilient mental foundation.",
    prerequisites: [
      "Wave 2 or equivalent certification",
      "Comfort with previous depth training",
      "Good equalization control",
    ],
    courseRequirements: [
      "STA 3'30",
      "DYNB 75m",
      "DNF 50m",
      "CWTB & FIM 34 - 40m",
      "CNF 25 - 30m",
      "CWTB Buddying 20m",
      "Rescue 20m + Surface Tow 20m",
    ],
    highlights: [
      "Transitioning to deep Frenzel and mouthfill equalization, plus reverse packing",
      "Attention deconcentration and relaxation techniques under performance pressure",
      "Qualification to act as an assistant instructor for Wave 1 and Wave 2 courses",
    ],
    note:
      "Best suited to divers who are eager to master recreational freediving training.",
    gallery: [
      "/images/courses/04.webp",
    ],
  },
];

export const introDetails: IntroDetails = {
  title: "Intro to Freediving",
  duration: "Half day",
  schedule: "8AM - 12NN | Weekdays and weekends - prior arrangement",
  price: "₱2,500",
  summary:
    "A first-timer session focused on comfort in the water, basic theory, breathing, safety, and a supervised open-water experience.",
  audience: [
    "First-timers who want a proper introduction",
    "Travelers curious about freediving in Siquijor",
    "Beginners who prefer a calm, safety-first approach",
  ],
  inclusions: [
    "Introductory theory session",
    "Breathing and basic relaxation techniques",
    "Open-water practice",
    "Photos and videos when conditions allow",
  ],
  exclusions: [
    "Environmental or cottage fees",
    "Site-to-site transport",
  ],
  notes: [
    "Session structure depends on sea conditions and student pace.",
    "Message first to confirm schedule and inclusions.",
  ],
  gallery: [
    "/images/intro/02.webp",
    "/images/intro/03.webp",
    "/images/intro/04.webp",
    "/images/intro/05.webp",
    "/images/intro/01.webp",
    "/images/intro/06.webp",
  ],
};

export const fundiveDetails: FundiveDetails = {
  title: "Siquijor Fundive with Guide",
  price: "₱1,500 per person",
  summary:
    "A guided fundive session for divers with prior intro-level experience who want local support and condition-based site planning.",
  schedule: "8:00 AM–12:00 NN or 1:00 PM–5:00 PM",
  minRequirement: "Intro to Freediving or equivalent experience required",
  inclusions: [
    "Guided session with certified instructor",
    "Up to two dive sites",
    "Around one hour per site",
    "Photos and videos",
  ],
  exclusions: [
    "Environmental fees",
    "Gear rental",
    "Site-to-site transport",
  ],
  transportAddOns: [
    "Solo motorbike transport: +₱700",
    "Group easyride/cab transport: +₱2,500",
  ],
  notes: [
    "Each session is planned based on actual conditions on the day.",
    "Typical session windows are 8:00 AM–12:00 NN or 1:00 PM–5:00 PM.",
    "Site choice depends on current, visibility, monsoon, tide, and traffic.",
  ],
  gallery: [
    "/images/fundive/01.webp",
    "/images/fundive/02.webp",
    "/images/fundive/15.webp",
    "/images/fundive/03.webp",
    "/images/fundive/16.webp",
    "/images/fundive/04.webp",
    "/images/fundive/05.webp",
    "/images/fundive/06.webp",
    "/images/fundive/07.webp",
    "/images/fundive/08.webp",
    "/images/fundive/09.webp",
    "/images/fundive/10.webp",
    "/images/fundive/11.webp",
    "/images/fundive/12.webp",
    "/images/fundive/13.webp",
    "/images/fundive/14.webp",
  ],
};

export const lineTrainingDetails: LineTrainingDetails = {
  title: "Line Training",
  price: "₱1,500–₱2,500",
  summary:
    "A coached line-training session for divers working on comfort, technique, efficiency, and depth progression.",
  schedule: "9:00 AM – 12:00 NN | Weekdays and weekends - prior arrangement",
  minRequirement: "Previous freediving experience required",
  rates: [
    "Solo or private coaching: contact for current rate",
    "Small group setup: contact for current rate",
  ],
  inclusions: [
    "Pre-dive planning & discussion",
    "Stretching & warm-up",
    "Safety and Rescue Protocol Review",
    "Open Water Session: Up to 2–3 hours line dives",
    "Post-dive feedback & debrief",
  ],
  exclusions: [
    "Environmental or cottage fees",
    "Gear rental",
    "Transport",
  ],
  notes: [
    "Best for divers with previous freediving experience.",
    "Final setup depends on conditions and diver level.",
  ],
  gallery: [
    "/images/line-training/01.webp",
    "/images/line-training/02.webp",
    "/images/line-training/03.webp",
    "/images/line-training/04.webp",
    "/images/line-training/05.webp",
    "/images/line-training/06.webp",
  ],
};

export const team: TeamMember[] = [
  {
    name: "Jether Serino",
    role: "Instructor/Athlete",
    certification: "Molchanovs W3 Instructor",
    bio: "Athlete freediver, professional freediving instructor, underwater photographer, and an accomplished visual artist with artworks exhibited in cultural institutions and museums",
    image: "/images/team/jether.webp",
  },
  {
    name: "Kalvin Klein Matas",
    role: "Master Freediver/ Assistant Instructor",
    certification: "Molchanovs W3",
    bio: "Underwater videographer, plane mechanic, content creator, dominant pickle ball player, chill surf skater, ultimate frisbee player, etc. (you name it)",
    image: "/images/team/kc.webp",
  },
  {
    name: "Glee Joshua Bunado",
    role: "Master Freediver/ Assistant Instructor",
    certification: "Molchanovs W3",
    bio: "Freediving since childhood, exploring tide pools on weekends and holidays; started training seriously in 2020 and earned his first certification in 2021. He assists in intro class for beginners and coaches line training for students refining form and depth technique. A chemical engineer now working as a software engineer, and active in various other sports in his free time. Teaches with patience above all, focusing on comfort and mastering equalization without rushing. Prefers dedicated line training over casual fundives, valuing the precision and deeper awareness.",
    image: "/images/team/buds.webp",
  },
  {
    name: "Bernard Serino",
    role: "Co-founder/ Master Freediver",
    certification: "Molchanovs W3",
    bio: "--------",
    image: "/images/team/bernard.webp",
  },
  {
    name: "Charisse Nicole Espinosa",
    role: "Co-founder/ Admin Officer/ Accountant",
    certification: " ",
    bio: "Has an immense dedication in freediving activities and related field, works mainly accounting and financial sectors",
    image: "/images/team/charisse.webp",
  },
  {
    name: "Rexon Bongat",
    role: "Fundive Guide",
    certification: "Molchanovs W2",
    bio: "Began freediving in 2015 after joining as a guide at the sanctuary — about 10 years of diving experience. Serves as Swake's videographer, and his background as a fisherman gives him sharp instincts for reading currents and depth underwater. Dives with safety at the front of his mind, for himself and for guests.",
    image: "/images/team/rexon.webp",
  },
  {
    name: "Jayson Abas",
    role: "Fundive Guide/ SocMed Manager",
    certification: "Molchanovs W2",
    bio: "Started freediving in October 2023, talked into it by his friend Pipay for the self-challenge — 3 years in now. Handles marketing, line training, and fundive guiding. Outside diving: surfskating, coffee, Dota, and tour guiding at waterfalls and island tours. Always checks water conditions and temperature first to dial in camera settings for smoother edits. Describes the feeling underwater as being one with the sea creatures, respectfully.",
    image: "/images/team/jayson.webp",
  },
  {
    name: "John Lloyd Payla",
    role: "Fundive Guide",
    certification: "Molchanovs W2",
    bio: "Started out just tagging along on dives at Tulapos Marine Sanctuary — 4 years in now. Aalso guides at Tulapos Marine Sanctuary. Outside diving: basketball and frisbee.",
    image: "/images/team/johnl.webp",
  },
  {
    name: "Soyinx Lazarte",
    role: "Fundive Guide/ Club President/ Marketing",
    certification: "Molchanovs W1",
    bio: "Started freediving in 2021, during the pandemic, with Swake's OGs. Works in service to farmers and fishermen in San Juan outside diving. Known for patience, video, and reading sea conditions — believes freediving is rare and amazing, since only 1 in 1000 people do it.",
    image: "/images/team/soysoy.webp",
  },
  {
    name: "Reyida Keith Ocao",
    role: "Administrative Officer/ Finance",
    certification: "Molchanovs W1",
    bio: "Started freediving 2 years ago after encouragement from KC. Handles Swake's finance and dive/gear records, invoicing, and client payments; and enjoys pickleball and nature trips.  Patient, calm, and focused underwater, always chasing a bit more depth.",
    image: "/images/team/reyida.webp",
  },
  {
    name: "Sul Dahunan",
    role: "Snorkeling guide",
    certification: "Candidate Molchanovs W1",
    bio: "Started freediving as a tour guide and has been diving for 3 years since. Now works as a DA-NIR staff and part-time guide and fundive videographer, capturing underwater footage and editing it himself. Playfully explore angles for a great shot.",
    image: "/images/team/sul.webp",
  },
];
