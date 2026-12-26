// Single source of truth for company facts.
// Only verified details belong here. Anything marked TODO must be
// confirmed by the founder before launch — never invent contact details.

export const site = {
  name: "7CODE",
  // Final domain: set NEXT_PUBLIC_SITE_URL in Vercel (no trailing slash). Sitemap, canonicals,
  // share images, schema and llms.txt all follow it.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://7code.digital").replace(/\/$/, ""),
  tagline: "We build. We grow. We transform.",
  description:
    "AI automation, custom software, SaaS and web development for businesses in the UAE, Saudi Arabia and worldwide. Senior engineers, fixed quotes, code you own.",
  founder: {
    name: "Muhammad Bilal Iftikhar",
    role: "Founder & technical lead",
    photo: "/team/muhammad-bilal-iftikhar.jpg", // square, 800px
    yearsExperience: "6+", // documented in CV
    upwork: "https://www.upwork.com/freelancers/~012e9b9487fa4f8fce",
    linkedin: "https://www.linkedin.com/in/mbilaliftikhar/",
    portfolio: "https://mbilaliftikhar.vercel.app/",
  },
  // Abdul joined Bilal as co-founder of 7CODE.
  cofounder: {
    name: "Abdul",
    role: "Co-Founder",
  },
  contact: {
    // UAE WhatsApp is the primary "message us" target (the wa.me link below).
    whatsapp: "+971566390908",
    whatsappDisplay: "+971 56 639 0908",
    // Both direct lines, shown across the site (from the 7CODE letterhead).
    phoneUae: "+971566390908",
    phoneUaeDisplay: "+971 56 639 0908",
    phonePk: "+923247203309",
    phonePkDisplay: "+92 324 7203309",
    email: "hello@7code.digital",
  },
  address: {
    street: "43 Shahbaz Town, Jhang Road",
    city: "Faisalabad",
    region: "Punjab",
    country: "Pakistan",
    display: "43 Shahbaz Town, Jhang Road, Faisalabad, Pakistan",
  },
  location: {
    headquarters: "Faisalabad, Punjab, Pakistan",
    markets: ["Pakistan", "United Arab Emirates", "Oman", "Saudi Arabia", "United Kingdom", "United States"],
  },
  // Tax registration (sole proprietor), not company incorporation. Never publish the number: it is the founder's CNIC.
  registration: "Registered as 7codedigital with the Federal Board of Revenue, Pakistan",
  social: {
    // 7CODE company page; the founder's own profile is site.founder.linkedin
    linkedin: "https://www.linkedin.com/company/7code-digital/",
    instagram: "https://www.instagram.com/7code.digital/",
    github: "https://github.com/BilalIftikhar",
  },
} as const;

export const whatsappLink = (text = "Hi 7CODE, I'd like to discuss a project.") =>
  `https://wa.me/${site.contact.whatsapp.replace("+", "")}?text=${encodeURIComponent(text)}`;

// Site-wide SEO keywords. Google ignores the meta keywords tag, but Bing and
// several AI answer engines still read it, so we keep a focused, non-spammy set
// that mirrors the services and markets the site is actually built around.
// Per-page metadata can pass its own list through meta({ keywords }).
export const keywords = [
  "web development agency",
  "web development company Dubai",
  "web design agency Abu Dhabi",
  "Next.js development agency",
  "React development company",
  "Laravel development company",
  "Shopify development agency",
  "WordPress development",
  "custom web application development",
  "mobile app development",
  "SaaS development",
  "ecommerce website development",
  "SEO agency Dubai",
  "SEO company Abu Dhabi",
  "local SEO UAE",
  "answer engine optimisation",
  "generative engine optimisation",
  "AI search optimisation",
  "digital marketing agency UAE",
  "Google Ads management",
  "UI UX design agency",
  "AI automation",
  "AI chatbot development",
  "software development company Faisalabad",
  "web development Saudi Arabia",
  "web development Oman",
  "web development Pakistan",
] as const;
