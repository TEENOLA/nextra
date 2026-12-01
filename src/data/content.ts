/**
 * All the text on the site lives in this file.
 * Anything in [square brackets] is a placeholder waiting for real content from Nextra.
 * To update the site, edit the values here. The components do not need to change.
 */

export const company = {
  name: "Nextra Technologies Ltd",
  shortName: "nextra",
  phone: "0708 862 7584",
  rcNumber: "RC 7072722",
  // Digits only, with country code (234 replaces the leading 0). Used for WhatsApp links.
  whatsappNumber: "2347088627584",
  email: "[info@yourdomain.com]",
  address: "[Office address]",
  openingHours: "Mon–Sat [OPENING HOURS]",
  serviceArea: "[YOUR CITY / STATES]",
};

/** Builds a WhatsApp link that opens a chat with a ready-typed message. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage = "Hello Nextra Technologies, I would like to make an enquiry.";

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Industries", href: "#industries" },
  { label: "Solutions", href: "#solutions" },
  { label: "Projects", href: "#projects" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  image: "/images/hero.jpg",
  headline: "Solar power and security,",
  highlight: "installed properly",
  text: "Complete solar, inverter and CCTV systems for homes, shops and businesses, supplied and installed by a team that stays with you after the job.",
  startingPrice: "₦[YOUR PRICE]",
};

export const stats = [
  { value: "[00]+", label: "Installations" },
  { value: "[00]+", label: "Years in business" },
  { value: "[00]", label: "Engineers" },
  { value: "[00]", label: "States served" },
];

export const about = {
  heading: "A local team for solar and surveillance",
  story:
    "[Write the company story here: when Nextra started, what you set out to do and who you serve.]",
  promise: "[One-line company promise]",
  mainImage: "/images/installs/home-felicity.jpg",
  secondImage: "/images/installs/home-vomi.jpg",
  points: [
    { title: "[Differentiator one]", text: "[One line explaining it.]" },
    { title: "[Differentiator two]", text: "[One line explaining it.]" },
    { title: "[Differentiator three]", text: "[One line explaining it.]" },
  ],
};

export const reasons = [
  {
    title: "Professionally installed",
    text: "Every system is fitted, tested and handed over by a trained team.",
  },
  {
    title: "Quality equipment",
    text: "Clear specifications on every package, so you know what you are paying for.",
  },
  {
    title: "Quotes without pressure",
    text: "Message us or send the form. We confirm details before any payment.",
  },
  {
    title: "Support after install",
    text: "Technical help and maintenance when you need it, not only on day one.",
  },
];

export const industries = [
  { image: "/images/installs/home-felicity.jpg", title: "Homes", text: "[Short line on home power and security.]" },
  { image: "/images/installs/shop-gospower-tall.jpg", title: "Shops and offices", text: "[Short line on small business needs.]" },
  { image: "/images/installs/office-growatt.jpg", title: "Schools and clinics", text: "[Short line on institutional needs.]" },
  { image: "/images/installs/large-deye.jpg", title: "Industrial sites", text: "[Short line on large-load needs.]" },
];

export const solutions = [
  {
    tier: "Residential",
    name: "Home systems",
    spec: "[X]kVA inverter · [X]kWh battery",
    features: ["[Feature one]", "[Feature two]", "[Feature three]"],
    price: "₦[YOUR PRICE]",
  },
  {
    tier: "Commercial",
    name: "Shop and office systems",
    spec: "[X]kVA inverter · [X]kWh battery",
    features: ["[Feature one]", "[Feature two]", "[Feature three]"],
    price: "₦[YOUR PRICE]",
  },
  {
    tier: "Industrial",
    name: "Large-load systems",
    spec: "[X]kVA inverter · [X]kWh battery",
    features: ["[Feature one]", "[Feature two]", "[Feature three]"],
    price: "₦[YOUR PRICE]",
  },
];

export const sizing = {
  heading: "Not sure what size you need?",
  text: "Tell us what you want to power. We will recommend a system and send you a quote.",
  example: {
    title: "[X]kVA system for [property type]",
    details: [
      { label: "Inverter", value: "[X]kVA" },
      { label: "Battery", value: "[X]kWh" },
      { label: "Panels", value: "[X] units" },
    ],
    price: "₦[YOUR PRICE]",
  },
};

export const projects = [
  { image: "/images/installs/large-deye.jpg", title: "[Project title]", location: "[Location]", system: "[X]kVA", property: "[Type]" },
  { image: "/images/installs/home-vomi.jpg", title: "[Project title]", location: "[Location]", system: "[X]kVA", property: "[Type]" },
  { image: "/images/installs/shop-gospower-dual.jpg", title: "[Project title]", location: "[Location]", system: "[X]kVA", property: "[Type]" },
];

// Add real reviews here (with the customer's permission). While the list is empty
// the reviews section shows placeholder cards, so swap them out before launch.
export const reviews = [
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
  { text: "[Paste a real customer review here.]", name: "[Customer name]", location: "[Location]" },
];

export const steps = [
  { title: "Enquire", text: "Message us or send the form. Tell us what you need to power or protect." },
  { title: "Assess", text: "We review your load and recommend a system." },
  { title: "Quote", text: "You get a clear quote with the full specification." },
  { title: "Inspect", text: "Where needed, we visit the site before scheduling the install." },
  { title: "Install", text: "Our engineers install, test and hand over your system." },
  { title: "Support", text: "Technical help and maintenance after the job is done." },
];

export const faqs = [
  {
    question: "Do I pay to request a quote?",
    answer:
      "[Explain your quote and payment process. For example: no payment is needed to request a quote; we confirm details first.]",
  },
  {
    question: "How long does installation take?",
    answer: "[Typical installation time for homes and for larger systems.]",
  },
  {
    question: "Can I buy just a battery, inverter or camera?",
    answer: "[Say whether individual items are sold separately.]",
  },
  {
    question: "Which areas do you cover?",
    answer: "[List the states or areas you serve and how delivery costs are confirmed.]",
  },
  {
    question: "What happens after installation?",
    answer: "[Describe handover, warranty and after-sales support.]",
  },
];

export const enquiryTopics = [
  "General enquiry",
  "Quote for solar & inverter",
  "Quote for CCTV & surveillance",
  "Maintenance or support",
];

export const footerLinks = {
  company: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ],
  solutions: [
    { label: "Solar & inverter", href: "#solutions" },
    { label: "CCTV", href: "#solutions" },
    { label: "Industries", href: "#industries" },
    { label: "System sizing", href: "#sizing" },
  ],
};
