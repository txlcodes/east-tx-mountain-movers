export const site = {
  name: "East Tx Mountain Movers",
  shortName: "Mountain Movers",
  phone: "(903) 952-2399",
  phoneHref: "tel:+19039522399",
  email: "info@easttxmountainmovers.com", // placeholder — confirm with client
  address: "Tyler, TX", // mobile moving company — no storefront
  mapsHref: "https://maps.google.com/?q=Tyler,+TX",
  hours: "Call ahead to confirm today's hours",
  tagline: "We move mountains — careful, dependable moving for East Texas.",
  serving: "Local and long-distance moving serving Tyler & East Texas",
  city: "Tyler",
  region: "East Texas", // broader service region, used in narrative copy
  license: "", // shown nowhere if empty — TXDMV/USDOT numbers live in trustBadges instead

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "We Move Mountains",
  },

  // ── Header red strip ─────────────────────────────────────────────────
  headerTag: "Tyler's careful movers — local & long-distance, licensed & insured",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Licensed, insured movers for local and long-distance moves across Tyler and East Texas — loading, unloading, packing, and furniture assembly handled with care, every time.",
  footerVisitLine: "Mobile crew — we come to you, no storefront to visit",
  footerAreaSuffix: "and surrounding East Texas communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready to move?",
  ctaHeadingAccent: "Let's talk dates.",
  ctaSub:
    "Call or send a message with your move date and details — we'll walk you through pricing and get you on the schedule.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to East Tx Mountain Movers. What can we help with?",
    quick: [
      { key: "quote", label: "💬 Get a free quote" },
      { key: "schedule", label: "📅 Schedule a move date" },
      { key: "services", label: "📦 What services do you offer?" },
      { key: "areas", label: "📍 Do you serve my area?" },
      { key: "human", label: "🙋 Talk to a person" },
    ],
    topicMap: {
      quote: "Free quote request",
      schedule: "Schedule a move date",
      services: "Services question",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's your move date and where are you moving from/to?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "East Tx Mountain Movers | Local & Long-Distance Moving in Tyler, TX",
      description:
        "East Tx Mountain Movers is Tyler, TX's careful moving company: local & long-distance moving, packing, loading/unloading, and furniture assembly/disassembly. Licensed & insured. Call (903) 952-2399.",
      keywords: [
        "movers Tyler TX",
        "moving company Tyler Texas",
        "local movers Tyler",
        "long distance movers East Texas",
        "packing services Tyler TX",
        "furniture movers Tyler",
        "residential movers Tyler TX",
        "affordable movers East Texas",
      ],
    },
    services: {
      title: "Services | East Tx Mountain Movers — Tyler, TX Moving Company",
      description:
        "Local moving, long-distance moving, packing services, loading/unloading, and furniture assembly/disassembly — East Tx Mountain Movers, serving Tyler & East Texas. Call (903) 952-2399.",
    },
    contact: {
      title: "Contact | East Tx Mountain Movers — Tyler, TX",
      description:
        "Call (903) 952-2399 or send a message for a free moving quote in Tyler, TX and East Texas. Licensed & insured, TXDMV #010162336C, USDOT #4375199.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/p/East-Tx-Mountain-Movers-61564935912820/", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Tyler,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Local Moving",
  "Long-Distance Moving",
  "Packing Services",
  "Loading & Unloading",
  "Furniture Assembly/Disassembly",
  "Commercial Moving",
  "Something Else",
];
export const contactFormButtonLabel = "Get a Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "Local Moving", icon: "truck" },
  { label: "Long-Distance Moving", icon: "gauge" },
  { label: "Packing Services", icon: "boxes" },
  { label: "Assembly & Disassembly", icon: "wrench" },
];

// "Tired of…" pain points
export const painPoints = [
  "Movers who show up late — or not at all",
  "A quote that doubles once the truck is loaded",
  "Boxes that show up crushed or belongings that show up broken",
  "Trying to find friends with a truck for the third time this year",
  "Movers who rush and leave dings in your walls and furniture",
  "No idea who's actually showing up at your door",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "truck",
    title: "Licensed & Insured Crew",
    desc: "TXDMV #010162336C, USDOT #4375199 — a real, credentialed moving company, not a couple of guys with a rented truck.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "You'll know the cost before moving day — no padded numbers once your things are already on the truck.",
  },
  {
    icon: "boxes",
    title: "We Handle It With Care",
    desc: "Furniture blankets, careful loading, and assembly/disassembly done right — your things treated like they're ours.",
  },
  {
    icon: "warehouse",
    title: "Local & Family-Run",
    desc: "Based right here in Tyler — straight answers, fair prices, and a crew that knows East Texas.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Licensed & insured movers for local and long-distance moves",
  "Upfront pricing before your move date is confirmed",
  "Careful loading, unloading, and furniture assembly",
  "A 100% recommend rating from real customers on Facebook",
  "Residential and commercial moves, done right",
];

// Honest trust strip
export const trustBadges = [
  "Licensed & Insured",
  "TXDMV #010162336C",
  "USDOT #4375199",
  "100% Recommended (Facebook)",
  "Local & Family-Run",
  "Residential & Commercial",
];

// What We Do (image cards)
export const services = [
  {
    title: "Local Moving",
    desc: "Across-town moves in Tyler and East Texas, handled start to finish — loading, transport, and unloading with a careful, experienced crew.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "Long-Distance Moving",
    desc: "Moving out of the ETX area? We plan the route, load it right, and get your belongings to your new home safely, wherever it is.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Packing Services",
    desc: "Full or partial packing so nothing gets left to chance — boxes labeled, fragile items wrapped, and everything ready to load.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Loading & Unloading",
    desc: "Renting your own truck or POD? We'll load or unload it for you — same careful handling, without the drive.",
    img: "/images/tools.jpg",
  },
  {
    title: "Furniture Assembly & Disassembly",
    desc: "Beds, dressers, sectionals and more — taken apart before the move and put back together at your new place, no missing screws.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Residential & Commercial Moves",
    desc: "Homes, apartments, and offices — we scale the crew to the job, with the same upfront pricing and careful handling either way.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Licensed, Insured, Accountable",
    desc: "TXDMV #010162336C and USDOT #4375199 on file — a real moving company you can hold to their word, not a stranger off Craigslist.",
  },
  {
    title: "Upfront Pricing on Every Move",
    desc: "You'll know the cost before your move date is locked in. No surprise number once the truck is already loaded.",
  },
  {
    title: "We Move Mountains — Carefully",
    desc: "Furniture blankets, careful loading, and assembly done right. Your belongings get treated like they matter, because they do.",
  },
  {
    title: "Hometown East Texas Crew",
    desc: "Based in Tyler, not a national franchise — straight answers, fair prices, and a crew that knows the area.",
  },
];

export const steps = [
  {
    title: "Call or Send a Message",
    desc: "Tell us your move date, where you're moving from and to, and roughly what needs to move.",
  },
  {
    title: "Get a Free, Upfront Quote",
    desc: "We'll walk you through pricing based on your move — no surprise numbers on moving day.",
  },
  {
    title: "Lock In Your Move Date",
    desc: "Confirm the date and we get your move on the schedule, local or long-distance.",
  },
  {
    title: "We Load, Haul & Unload",
    desc: "Our crew handles the packing, loading, transport, unloading, and furniture assembly.",
  },
  {
    title: "Settled Into Your New Place",
    desc: "Furniture back together, boxes where you want them — moving day, done.",
  },
];

// Placeholder testimonials — confirm real quotes with client. Note: real stat is a
// 100% recommend rating from 11 reviews on the business's Facebook page.
export const testimonials = [
  {
    name: "Tyler Homeowner",
    area: "Tyler, TX",
    text: "Showed up on time, wrapped every piece of furniture, and didn't waste a minute. Easiest move I've had in years.",
  },
  {
    name: "Whitehouse Customer",
    area: "Whitehouse, TX",
    text: "Quoted me a fair price up front and stuck to it. The crew was careful with everything, even the awkward stuff like the piano.",
  },
  {
    name: "Lindale Customer",
    area: "Lindale, TX",
    text: "They loaded and unloaded a long-distance move for us without a single damaged box. Would call them again in a heartbeat.",
  },
];

export const areas = [
  "Tyler",
  "Whitehouse",
  "Bullard",
  "Flint",
  "Lindale",
  "Chandler",
  "Noonday",
  "Winona",
  "Troup",
  "Arp",
  "Jacksonville",
  "Hideaway",
  "Van",
  "Mineola",
];

export const faqs = [
  {
    q: "Do you handle long-distance moves, or just local?",
    a: "Both. We handle local moves around Tyler and East Texas as well as long-distance moves out of the area — call with your details and we'll quote it.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We're licensed and insured — TXDMV #010162336C and USDOT #4375199 — so your move is covered from start to finish.",
  },
  {
    q: "Do you give a price before the move, or after?",
    a: "Before. You'll get an upfront quote before your move date is confirmed — no surprise number once the truck is loaded.",
  },
  {
    q: "Do you offer packing services, or just loading?",
    a: "We offer full or partial packing services in addition to loading, transport, and unloading — tell us what you need and we'll build the quote around it.",
  },
  {
    q: "Can you assemble and disassemble furniture?",
    a: "Yes — beds, dressers, sectionals and more. We'll take it apart before the move and put it back together at your new place.",
  },
  {
    q: "Do you have a storefront I can visit?",
    a: "We're a mobile crew — we come to you rather than working out of a storefront. Call or message us and we'll set up your quote and move date directly.",
  },
  {
    q: "Do you move offices and commercial spaces?",
    a: "We do. We handle residential and commercial moves alike, scaling the crew to the size of the job.",
  },
  {
    q: "How far in advance should I book?",
    a: "As soon as you have a move date in mind, especially for long-distance moves or peak season — call ahead to lock in your date.",
  },
];

export const gallery = [
  { img: "/images/repair-plumber.jpg", title: "Local moving" },
  { img: "/images/pipes.jpg", title: "Long-distance moving" },
  { img: "/images/fixtures.jpg", title: "Careful packing" },
  { img: "/images/tools.jpg", title: "Loading & unloading" },
  { img: "/images/fittings.jpg", title: "Furniture assembly" },
  { img: "/images/faucet.jpg", title: "Residential & commercial moves" },
  { img: "/images/commercial.jpg", title: "On the road across East Texas" },
  { img: "/images/home.jpg", title: "Settled into your new home" },
];
