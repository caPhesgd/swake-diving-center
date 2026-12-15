import { whatsappLink } from "@/lib/booking";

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
  // Short name used on their page and in its address: "KC" → /team/kc
  nickname: string;
  takesBookings?: boolean;
  // Instagram username without the @, shown on their page and About card.
  instagram?: string;
  // Official profiles (Molchanovs, AIDA…), shown as links on their page.
  links?: { label: string; href: string }[];
  role: string;
  certification?: string;
  bio: string;
  image?: string;
  featured?: boolean;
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
  // This course's poster, shown on its card on the Courses page.
  poster: string;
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
  whatsapp: whatsappLink,
  instagram: "https://ig.me/m/swakefreedivers_siquijor",
  facebook: "https://www.messenger.com/t/115348667850263",
  // Google Business Profile (share link from Google Maps)
  googleMaps: "https://maps.app.goo.gl/pJjqGGs3pJNucwXn9",
  googleReview: "https://g.page/r/CdXooKCIaR5pEAE/review",
};

// Public profile pages (for search engines; the links above open chats).
export const profiles = {
  instagram: "https://www.instagram.com/swakefreedivers_siquijor/",
  facebook: "https://www.facebook.com/SwakeFreediversSiquijor",
  // Swake's official school page on Molchanovs Movement
  molchanovsSchool: "https://move.molchanovs.com/freediving_school/swak%C4%93-freediving?tab=About",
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
  // Homepage title and description in Google results (keep the description
  // under ~155 characters so it isn't cut off).
  searchTitle: "Freediving in Siquijor – Lessons, Fundives & Courses | Swake Freedivers",
  searchDescription:
    "Learn to freedive in Siquijor with a local team: beginner intro sessions, guided fundives, line training and Molchanovs Wave 1–3 courses. Book online.",
  // Shown in link previews (Facebook, WhatsApp, Messenger…)
  tagline:
    "A Molchanovs-certified instructor, Wave 3 assistant instructors, depth athletes and guides. Small groups and a local team who’ll know you by name.",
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
    // Sawang Point pin on our Google Business Profile
    geo: { latitude: 9.1378097, longitude: 123.5190615 },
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
      "A half-day (8AM–12NN) first-timer experience covering essential theory, breathing practice, and a supervised open-water session.",
    priceLabel: "₱2,500",
    ctaLabel: "View Intro",
    href: "/services/intro-to-freediving",
    image: "/images/intro/07.webp",
    imageAlt: "Intro class group listening to a theory briefing in a bamboo beach hut",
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

// Training photos shown in the Courses page gallery.
export const coursePhotos: string[] = [
  "/images/courses/05.webp",
  "/images/courses/06.webp",
  "/images/courses/07.webp",
];

export const courseCards: CourseCard[] = [
  {
    title: "Molchanovs Wave 1",
    duration: "2–3 days",
    price: "Rates on request. Local and foreign diver rates differ.",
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
    poster: "/images/courses/02.webp",
  },
  {
    title: "Molchanovs Wave 2",
    duration: "3-4 days",
    price: "Rates on request. Local and foreign diver rates differ.",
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
    poster: "/images/courses/03.webp",
  },
  {
    title: "Molchanovs Wave 3",
    duration: "4-5 days",
    price: "Rates on request. Local and foreign diver rates differ.",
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
    poster: "/images/courses/04.webp",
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
    "Mask, snorkel & plastic fins",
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
    "/images/intro/07.webp",
    "/images/intro/10.webp",
    "/images/intro/03.webp",
    "/images/intro/04.webp",
    "/images/intro/05.webp",
    "/images/intro/01.webp",
    "/images/intro/06.webp",
    "/images/intro/08.webp",
    "/images/intro/09.webp",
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
    "Underwater adventure with certified guide",
    "Up to two dive sites",
    "Around one hour per site",
    "Photos and videos",
  ],
  exclusions: [
    "Environmental fees",
    "Gear rental (rates below)",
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
    "Gear rental (rates below)",
    "Transport",
  ],
  notes: [
    "Best for divers with previous freediving experience.",
    "Final setup depends on conditions and diver level.",
  ],
  gallery: [
    "/images/line-training/07.webp",
    "/images/line-training/08.webp",
    "/images/line-training/09.webp",
    "/images/line-training/01.webp",
    "/images/line-training/03.webp",
    "/images/line-training/04.webp",
    "/images/line-training/05.webp",
    "/images/line-training/06.webp",
  ],
};

export const team: TeamMember[] = [
  {
    name: "Jether Serino",
    nickname: "Jether",
    instagram: "jether.serino",
    links: [
      {
        label: "Verified Molchanovs",
        href: "https://move.molchanovs.com/user_profile/1672734975891x237889615665651800?tab=About%20me",
      },
      {
        label: "AIDA athlete",
        href: "https://www.aidainternational.org/Athletes/Profile-75021b96-d9e6-413b-a556-ed073450e350",
      },
    ],
    role: "Freediving Instructor",
    certification: "Molchanovs W3 Instructor",
    bio: "Jether is a freediving instructor, competitive freediver, and visual artist based in Siquijor, and a member of AIDA Philippines. He leads Swake's courses, from intro sessions to Molchanovs Wave 3 certification. Outside the water, he works in fine art, and his work has appeared in Philippine art competitions, including the Jose T. Joya Awards. You'll see both sides in how he teaches: technical, patient, and attentive to detail.",
    image: "/images/team/jether.webp",
    featured: true,
  },
  {
    name: "Kalvin Klein Matas",
    nickname: "KC",
    instagram: "_kalvinkleinmatas",
    role: "Master Freediver/Assistant Instructor",
    certification: "Molchanovs W3",
    bio: "KC has been diving the waters in Siquijor with Swake since 2019, and for part of that time he was also working as a plane mechanic. He was the first to receive a client booking for a fundive as a Wave 1 certified diver. He has since become an official instructor assistant and now combines teaching with underwater videography and content creation. On land, he is a dominant pickleball player and also plays ultimate frisbee and surfs and skates, all at an easy pace.",
    image: "/images/team/kc.webp",
  },
  {
    name: "Glee Joshua Bunado",
    nickname: "Buds",
    instagram: "gleejoshuabunado",
    role: "Master Freediver/Assistant Instructor",
    certification: "Molchanovs W3",
    bio: "Buds started freediving since childhood, exploring tide pools on weekends and holidays. He started training seriously in 2020 and earned his first certification in 2021. He assists in intro class for beginners and coaches line training for students refining form and depth technique. A chemical engineer now working as a software engineer, and active in various other sports in his free time. He teaches with patience above all, focusing on comfort and mastering equalization without rushing, and prefers dedicated line training over casual fundives, valuing the precision and deeper awareness.",
    image: "/images/team/buds.webp",
  },
  {
    name: "Bernard Serino",
    nickname: "Bernard",
    links: [
      {
        label: "AIDA athlete",
        href: "https://www.aidainternational.org/Athletes/Profile-b1c86ae4-2f38-4deb-b2a1-a6959d3d59c5",
      },
    ],
    role: "Co-founder & Master Freediver",
    certification: "Molchanovs W3",
    bio: "He loves freediving as much as learning, and it is something he will always go back to.",
    image: "/images/team/bernard.webp",
  },
  {
    name: "Charisse Nicole Espinosa",
    nickname: "Charisse",
    // Admin: no "Book with …" button on their page.
    takesBookings: false,
    role: "Co-founder & Admin Officer",
    certification: " ",
    bio: "A Certified Public Accountant whose career is mainly in the accounting and financial sectors. Alongside her profession, she has an immense dedication to Siquijor's freediving community.",
    image: "/images/team/charisse.webp",
  },
  {
    name: "Rexon Bongat",
    nickname: "Rexon",
    instagram: "xonertangob",
    role: "Fundive Guide",
    certification: "Molchanovs W2",
    bio: "Rexon began freediving in 2015 after joining as a guide at the sanctuary — about 10 years of diving experience. He serves as fundive guide, training safety, and Swake's videographer. His background as a fisherman gives him sharp instincts for reading currents and depth underwater. He dives with safety at the front of his mind, for himself and for guests.",
    image: "/images/team/rexon.webp",
  },
  {
    name: "Jayson Abas",
    nickname: "Jayson",
    instagram: "ur_islandpapi",
    role: "Fundive Guide/Content Creator",
    certification: "Molchanovs W2",
    bio: "Jayson started freediving in October 2023, talked into it by his friend Pipay for the self-challenge — 3 years in now. He handles our media content, team training safety, and fundive guiding. Outside diving: surfskating, coffee, Dota, and tour guiding at waterfalls and island tours. Always checks water conditions and temperature first to dial in camera settings for smoother edits. He describes the feeling underwater as being one with the sea creatures, respectfully.",
    image: "/images/team/jayson.webp",
  },
  {
    name: "John Lloyd Payla",
    nickname: "Lloyd",
    instagram: "johnlloyd_payla",
    role: "Fundive Guide",
    certification: "Molchanovs W2",
    bio: "Lloyd started out just tagging along on dives at Tulapos Marine Sanctuary since 2020. Also guides at Tulapos Marine Sanctuary. Outside diving: outdoor camping, basketball, and frisbee.",
    image: "/images/team/johnl.webp",
  },
  {
    name: "Soyinx Lazarte",
    nickname: "Soysoy",
    instagram: "so_yinx",
    role: "Community President & Fundive Guide",
    certification: "Molchanovs W1",
    bio: "Soysoy started freediving in 2021, during the pandemic, with Swake's OGs. He serves as public servant to farmers and fishermen in San Juan outside diving. Known for patience, and reading sea conditions — he believes freediving is rare and amazing, since only 1 in 1000 people do it.",
    image: "/images/team/soysoy.webp",
  },
  {
    name: "Reyida Keith Ocao",
    nickname: "Keith",
    // Admin: no "Book with …" button on their page.
    takesBookings: false,
    role: "Admin Officer",
    certification: "Molchanovs W1",
    bio: "Keith started freediving in 2024 after encouragement from KC. She handles Swake's financial records and enjoys pickleball and nature trips. She is known to be patient, calm, and focused underwater, and is always chasing a bit more depth.",
    image: "/images/team/reyida.webp",
  },
  {
    name: "Sul Dahunan",
    nickname: "Sul",
    instagram: "islandtour_dad",
    role: "Snorkeling guide",
    certification: "Candidate Molchanovs W1",
    bio: "Sul has been diving for 3 years since. He works as a DA-NIR staff and part-time guide/fundive videographer during weekends - playfully explore angles for a great shot.",
    image: "/images/team/sul.webp",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
};

// One description per image path; shared by every gallery that shows it.
export const imageAlts: Record<string, string> = {
  "/images/intro/01.webp":
    "Smiling student holding a Swake Freedivers 13 m personal best sign next to his instructor",
  "/images/intro/02.webp":
    "Instructor resting on an orange freediving buoy at the surface under a blue sky",
  "/images/intro/03.webp":
    "Freediver in a red swimsuit equalizing while descending beside the dive line",
  "/images/intro/04.webp":
    "Two students laughing at the surface beside a yellow buoy",
  "/images/intro/05.webp":
    "Student on a sandy beach holding a 13 m personal best sign",
  "/images/intro/06.webp":
    "Student holding a Swake Freedivers sign showing a 15 m free immersion personal best",
  "/images/intro/07.webp":
    "Intro class group listening to a theory briefing in a bamboo beach hut",
  "/images/intro/08.webp":
    "Instructor teaching a large intro class seated in a bamboo hut before the water session",
  "/images/intro/09.webp":
    "Students in wetsuits following a dry breathing lesson in the bamboo hut",
  "/images/intro/10.webp":
    "Intro class group standing waist-deep in clear water by outrigger boats after their session",

  "/images/fundive/01.webp": "Freediver gliding over a large table coral",
  "/images/fundive/02.webp":
    "Freediver swimming over a coral reef just below the surface",
  "/images/fundive/03.webp":
    "Freediver gliding over a shallow reef with a table coral in turquoise water",
  "/images/fundive/04.webp": "Freediver swimming past hard corals on a shallow reef",
  "/images/fundive/05.webp": "Freediver in a playful backward pose above the reef",
  "/images/fundive/06.webp":
    "Freediver in a dark rash guard looking up toward the light",
  "/images/fundive/07.webp":
    "Freediver exploring a rocky reef beside an underwater rock wall",
  "/images/fundive/08.webp":
    "Freediver lying on white sand between artificial reef frames, seen from above",
  "/images/fundive/09.webp":
    "Freediver in a white swimsuit rising through blue water beside the dive line",
  "/images/fundive/10.webp":
    "Freediver in a white mask swimming toward the camera over the reef",
  "/images/fundive/11.webp": "Freediver gliding low over a white sand bottom",
  "/images/fundive/12.webp": "Sea turtle resting among corals and seaweed",
  "/images/fundive/13.webp":
    "Freediver looking up toward the surface while ascending beside the dive line",
  "/images/fundive/14.webp": "Freediver holding the dive line in deep blue water",
  "/images/fundive/15.webp":
    "Smiling freediver sitting on an underwater swing above the reef",
  "/images/fundive/16.webp":
    "Freediver standing on the sea floor in rays of sunlight",

  "/images/line-training/01.webp":
    "Freediver ascending the training line while a buddy watches nearby",
  "/images/line-training/03.webp":
    "Freediver in a wetsuit pulling down the orange training line",
  "/images/line-training/04.webp":
    "Freediver in a wetsuit pulling along the training line in deep blue water",
  "/images/line-training/05.webp":
    "Close-up of a freediver in a hooded wetsuit reaching up the line toward the surface",
  "/images/line-training/06.webp":
    "Freediver pulling up the training line toward the surface",
  "/images/line-training/07.webp":
    "Freediver in a wetsuit holding the training line just below the sunlit surface",
  "/images/line-training/08.webp":
    "Freediver descending head-first beside the training line in deep blue water",
  "/images/line-training/09.webp":
    "Freediver hanging on the training line in clear blue water",

  "/images/courses/01.webp":
    "Molchanovs Wave 1–3 Instructor poster showing an instructor and students on the dive line",
  "/images/courses/02.webp":
    "Molchanovs Wave 1 Course poster: 2–3 day course",
  "/images/courses/03.webp":
    "Molchanovs Wave 2 Course poster: 3–4 day course",
  "/images/courses/04.webp":
    "Molchanovs Wave 3 Course poster: 4–5 day course, training to freedive comfortably to 34–40 m in open water",
  "/images/courses/05.webp":
    "Two freedivers on the dive line in deep blue water, one ascending with arms raised",
  "/images/courses/06.webp":
    "Freediver in a black wetsuit descending head-first along the line, giving a hand sign",
  "/images/courses/07.webp":
    "Freediver heading down the line head-first while a buddy watches from the surface",
};

export function withAlts(images: string[]): GalleryImage[] {
  return images.map((src, index) => ({
    src,
    alt: imageAlts[src] ?? `Photo ${index + 1}`,
  }));
}

export function teamSlug(member: TeamMember) {
  return member.nickname.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function findTeamMember(slug: string | undefined) {
  return slug ? team.find((member) => teamSlug(member) === slug.toLowerCase()) : undefined;
}
