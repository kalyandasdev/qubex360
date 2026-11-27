export const services = [
  {
    id: "websites",
    no: "01",
    title: "Website design & development",
    blurb:
      "Fast, mobile-first websites that look sharp and turn visitors into enquiries. From one-page business sites to full e-commerce stores.",
    points: ["Business & portfolio sites", "E-commerce stores", "Landing pages", "Next.js, React & Laravel"],
  },
  {
    id: "software",
    no: "02",
    title: "ERP & custom software",
    blurb:
      "Replace registers and spreadsheets with software built around how your business actually runs: stock, billing, staff, students, bookings.",
    points: ["Inventory & billing", "School management", "CRM & lead tracking", "Admin dashboards"],
  },
  {
    id: "mobile",
    no: "03",
    title: "Mobile app development",
    blurb:
      "Android and iOS apps from one codebase with Flutter or React Native, launched on the Play Store and App Store.",
    points: ["Android & iOS apps", "Flutter & React Native", "Play Store & App Store launch", "Push notifications & payments"],
  },
  {
    id: "seo",
    no: "04",
    title: "SEO & Google visibility",
    blurb:
      "Show up when people nearby search for what you sell. Technical SEO, local listings and content that ranks and keeps ranking.",
    points: ["Google Business Profile", "Local & technical SEO", "Speed & Core Web Vitals", "Monthly reports"],
  },
  {
    id: "marketing",
    no: "05",
    title: "Digital marketing",
    blurb:
      "Social media, paid ads and WhatsApp campaigns that bring in real leads, tracked end to end so you know what every rupee returns.",
    points: ["Meta & Google Ads", "Social media management", "WhatsApp marketing", "Analytics & tracking"],
  },
  {
    id: "design",
    no: "06",
    title: "Graphic & logo design",
    blurb:
      "Logos, brand identity and everyday graphics that make your business look as good as it is, from business cards to social posts.",
    points: ["Logo & brand identity", "Social media graphics", "Flyers, brochures & banners", "Packaging & print"],
  },
];

export const work = [
  {
    title: "School management system",
    kind: "ERP · Education",
    text: "Admissions, fees, attendance, exams and report cards in one admin-friendly system for schools.",
    tags: ["Laravel", "MySQL"],
    tone: "from-emerald-400 to-teal-700",
  },
  {
    title: "Inventory & stock manager",
    kind: "ERP · Retail",
    text: "Real-time stock, purchase and sales tracking with low-stock alerts and GST-ready billing.",
    tags: ["Next.js", "PostgreSQL"],
    tone: "from-sky-400 to-indigo-700",
  },
  {
    title: "Automated news portal",
    kind: "Website · Publishing",
    text: "A news site with an automated publishing pipeline, SEO-tuned article pages and fast load times.",
    tags: ["Automation", "SEO"],
    tone: "from-rose-400 to-fuchsia-700",
  },
  {
    title: "Travel agency website",
    kind: "Website · Travel",
    text: "Tour packages, enquiry forms and WhatsApp booking for a Guwahati travel agency.",
    tags: ["Next.js", "Tailwind"],
    tone: "from-lime-300 to-green-700",
  },
  {
    title: "OTT streaming platform",
    kind: "Web app · Media",
    text: "Full-stack video streaming app for a regional entertainment channel, with subscriptions, a content library and an admin panel.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    tone: "from-amber-400 to-orange-600",
  },
  {
    title: "Online store",
    kind: "E-commerce · Retail",
    text: "Product catalogue, cart, online payments and order tracking for a local retailer going online.",
    tags: ["E-commerce", "Payments"],
    tone: "from-yellow-300 to-amber-700",
  },
  // TODO: replace these two with real Qubex360 marketing projects (client type, what you ran, real results).
  {
    title: "Social media & Meta Ads",
    kind: "Digital marketing · Local business",
    text: "Monthly posts, reels and targeted Facebook & Instagram ads to bring nearby customers to a local business.",
    tags: ["Meta Ads", "Reels", "Content"],
    tone: "from-violet-400 to-fuchsia-700",
    mock: "social",
  },
  {
    title: "Google Ads & local SEO",
    kind: "Digital marketing · Services",
    text: "Search campaigns and a fully set-up Google Business Profile so customers find the business on Search and Maps.",
    tags: ["Google Ads", "Google Business", "Tracking"],
    tone: "from-cyan-400 to-blue-700",
    mock: "search",
  },
];

export const process = [
  { step: "Talk", text: "A free call or WhatsApp chat to understand your business, goals and budget." },
  { step: "Plan", text: "A clear proposal with scope, timeline and a fixed quote. No surprises later." },
  { step: "Build", text: "Design and development with regular previews, so you see progress every week." },
  { step: "Grow", text: "Launch, training and ongoing support, SEO and marketing to keep results coming." },
];

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on what you need. A simple business website costs far less than an e-commerce store or custom software. Tell us what you have in mind and we'll send a fixed quote within a day.",
  },
  {
    q: "How long does it take?",
    a: "Most business websites go live in 1–3 weeks. Custom software and ERP projects are planned in phases, with the first usable version usually ready in 4–8 weeks.",
  },
  {
    q: "Do you work with businesses outside Guwahati?",
    a: "Yes. We're based in Guwahati and work with clients across Assam and India over call, WhatsApp and video meetings.",
  },
  {
    q: "Will I be able to update the website myself?",
    a: "Yes. We can add an easy admin panel so you can change text, photos, products and prices without touching code, and we'll show you how.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Every project includes a support period. After that, you can choose a monthly plan covering hosting, updates, backups, SEO and marketing.",
  },
];

export const marketing = {
  channels: [
    { icon: "📣", title: "Meta Ads", text: "Facebook & Instagram campaigns aimed at people near you who are ready to buy." },
    { icon: "🔍", title: "Google Ads", text: "Show up at the top when someone searches for exactly what you sell." },
    { icon: "📱", title: "Social media", text: "Regular posts, reels and stories that keep your brand in front of customers." },
    { icon: "💬", title: "WhatsApp marketing", text: "Broadcasts, offers and follow-ups sent where your customers already chat." },
    { icon: "📍", title: "Google Business", text: "A complete, active profile so you appear on Maps and in local searches." },
    { icon: "🎬", title: "Content & creatives", text: "Ad designs, short videos and copy made for your audience." },
  ],
  funnel: [
    { label: "Reach", text: "Your brand gets seen" },
    { label: "Clicks", text: "Visitors land on your site" },
    { label: "Enquiries", text: "Visitors turn into leads" },
    { label: "Customers", text: "Leads become revenue" },
  ],
  monthly: [
    "Campaign setup & tracking",
    "Ad creatives & copy",
    "Monthly results report",
    "Updates on WhatsApp",
  ],
};
