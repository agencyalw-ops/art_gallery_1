/**
 * CENTRALIZED CONTENT CONFIGURATION
 * All copy, URLs, and CTA links are managed here for easy updates
 * All external links and CTAs point to https://alwgen.com
 */

export const SITE_CONFIG = {
  name: "Arteum",
  tagline: "Discover Exceptional Art & Curated Collections",
  baseUrl: "https://alwgen.com",
};

export const NAVIGATION = {
  primary: [
    { label: "Explore Gallery", href: "#gallery" },
    { label: "Collections", href: "#collections" },
    { label: "Artists", href: "#artists" },
    { label: "About", href: "#about" },
  ],
  secondary: [
    { label: "Documentation", href: "https://alwgen.com/docs" },
    { label: "Support", href: "https://alwgen.com/support" },
  ],
  cta: {
    label: "Get Started",
    href: "https://alwgen.com",
  },
};

export const HERO_SECTION = {
  eyebrow: "Welcome to Arteum",
  title: "Discover the World's Most Exceptional Art",
  subtitle: "Curated collections from emerging and established artists worldwide",
  cta: {
    label: "Explore Gallery",
    href: "https://alwgen.com",
  },
  secondaryCta: {
    label: "View Collections",
    href: "#collections",
  },
};

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Alpine Serenity",
    artist: "Classical Masters",
    category: "Landscape",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/ozFfLsZHOEMXrkCq.png",
    price: "$12,500",
    featured: true,
  },
  {
    id: 2,
    title: "Abstract Harmony",
    artist: "Contemporary Vision",
    category: "Abstract",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/kqrYZMlwvoRCxeKo.png",
    price: "$8,900",
    featured: true,
  },
  {
    id: 3,
    title: "Divine Grace",
    artist: "Sculptural Masterpiece",
    category: "Sculpture",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/CQxcHiglPmaxVYid.png",
    price: "$15,000",
    featured: true,
  },
  {
    id: 4,
    title: "Parisian Dreams",
    artist: "Impressionist Collection",
    category: "Impressionism",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/fnWZepEjAqOTAyQn.png",
    price: "$11,200",
    featured: true,
  },
  {
    id: 5,
    title: "Minimalist Elegance",
    artist: "Sketch Studies",
    category: "Drawing",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/fWgCZNtKktMDngeS.png",
    price: "$6,500",
    featured: false,
  },
  {
    id: 6,
    title: "Renaissance Nobility",
    artist: "Historical Portraits",
    category: "Portrait",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/kMUniqgwiXKjpVrk.png",
    price: "$18,000",
    featured: false,
  },
  {
    id: 7,
    title: "Surreal Visions",
    artist: "Dream Painters",
    category: "Surrealism",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/PGnEsbQAWBfPynbW.png",
    price: "$9,800",
    featured: false,
  },
  {
    id: 8,
    title: "Pop Culture Icon",
    artist: "Modern Expression",
    category: "Pop Art",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/RLpNlZhXXPdvkvLY.png",
    price: "$7,600",
    featured: false,
  },
  {
    id: 9,
    title: "Zen Landscape",
    artist: "Eastern Philosophy",
    category: "Ink Wash",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/RTtHVovsDECjTFuG.png",
    price: "$5,200",
    featured: false,
  },
  {
    id: 10,
    title: "Neon Future",
    artist: "Digital Pioneers",
    category: "Digital Art",
    image: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663675158559/LUYpLucLMyIjMIDt.png",
    price: "$10,500",
    featured: false,
  },
];

export const FEATURES = [
  {
    number: "01",
    title: "Curated Collections",
    description:
      "Hand-selected artworks from the world's most talented artists, carefully curated for discerning collectors.",
  },
  {
    number: "02",
    title: "Authentic Provenance",
    description:
      "Every piece comes with complete documentation and certification of authenticity from recognized institutions.",
  },
  {
    number: "03",
    title: "Global Artists",
    description:
      "Discover emerging and established artists from over 50 countries, each bringing unique perspectives and styles.",
  },
  {
    number: "04",
    title: "Expert Support",
    description:
      "Our team of art consultants is available to help you find the perfect piece for your collection.",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Arteum has transformed how I discover and collect contemporary art. The curation is impeccable.",
    author: "Alexandra Chen",
    title: "Art Collector & Curator",
  },
  {
    quote:
      "Working with Arteum has opened doors to collectors worldwide. Their platform is professional and reliable.",
    author: "Marcus Johannsen",
    title: "Contemporary Artist",
  },
  {
    quote:
      "The quality of artworks and the transparency in pricing make Arteum my go-to platform for acquisitions.",
    author: "Isabella Rossi",
    title: "Museum Director",
  },
];

export const COLLECTIONS = [
  {
    id: 1,
    name: "Contemporary Masters",
    description: "Works from today's most influential artists",
    count: 245,
    href: "https://alwgen.com/collections/contemporary",
  },
  {
    id: 2,
    name: "Classical Heritage",
    description: "Timeless pieces from art history",
    count: 189,
    href: "https://alwgen.com/collections/classical",
  },
  {
    id: 3,
    name: "Emerging Voices",
    description: "Discover the next generation of artists",
    count: 312,
    href: "https://alwgen.com/collections/emerging",
  },
  {
    id: 4,
    name: "Digital Revolution",
    description: "NFTs and digital artworks",
    count: 156,
    href: "https://alwgen.com/collections/digital",
  },
];

export const FOOTER = {
  tagline: "Connecting collectors with exceptional art worldwide",
  links: {
    company: [
      { label: "About Us", href: "https://alwgen.com/about" },
      { label: "Contact", href: "https://alwgen.com/contact" },
      { label: "Careers", href: "https://alwgen.com/careers" },
      { label: "Press", href: "https://alwgen.com/press" },
    ],
    resources: [
      { label: "Blog", href: "https://alwgen.com/blog" },
      { label: "Guide", href: "https://alwgen.com/guide" },
      { label: "FAQ", href: "https://alwgen.com/faq" },
      { label: "Support", href: "https://alwgen.com/support" },
    ],
    legal: [
      { label: "Privacy", href: "https://alwgen.com/privacy" },
      { label: "Terms", href: "https://alwgen.com/terms" },
      { label: "Cookies", href: "https://alwgen.com/cookies" },
      { label: "Sitemap", href: "https://alwgen.com/sitemap" },
    ],
  },
  copyright: "© 2026 Arteum. All rights reserved.",
};

export const CTA_BUTTONS = {
  primary: {
    label: "Explore Now",
    href: "https://alwgen.com",
  },
  secondary: {
    label: "Learn More",
    href: "https://alwgen.com/learn",
  },
  contact: {
    label: "Get in Touch",
    href: "https://alwgen.com/contact",
  },
};
