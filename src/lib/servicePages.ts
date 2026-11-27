// Detail content for each service page (/services/<slug>).
// `id` matches the entries in `services` in content.ts.

export type ServicePage = {
  id: string;
  slug: string;
  /** <h1> and page title, written the way people search */
  heading: string;
  /** Shorter title for the browser tab / search result */
  metaTitle: string;
  metaDescription: string;
  intro: string;
  included: { title: string; text: string }[];
  forWho: string[];
  tech: string[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  cta: string;
};

export const servicePages: ServicePage[] = [
  {
    id: "websites",
    slug: "website-development-guwahati",
    heading: "Website design & development in *Guwahati*",
    metaTitle: "Website Design & Development in Guwahati",
    metaDescription:
      "Fast, mobile-first business websites, e-commerce stores and landing pages, designed and built in Guwahati by Qubex360. Fixed quotes, no hidden costs.",
    intro:
      "Your website is often the first thing a customer sees. We design and build sites that load fast, look sharp on every phone and make it easy for visitors to call, message or buy.",
    included: [
      { title: "Custom design", text: "A layout made for your brand and your customers, not a template everyone else is using." },
      { title: "Mobile-first build", text: "Most of your visitors are on phones, so we design for small screens first." },
      { title: "Easy admin panel", text: "Change text, photos, products and prices yourself, without touching code." },
      { title: "WhatsApp & call buttons", text: "One tap to message or call you, placed where visitors actually look." },
      { title: "SEO basics built in", text: "Clean structure, page titles, Google Business links and fast loading from day one." },
      { title: "Hosting & domain setup", text: "We connect your domain, set up email if you need it and put the site live." },
    ],
    forWho: [
      "Shops, clinics, coaching centres and local service businesses",
      "Businesses whose current site is slow, outdated or hard to update",
      "Brands that want to sell online with an e-commerce store",
      "Anyone launching a product, event or campaign that needs a landing page",
    ],
    tech: ["Next.js", "React", "Laravel", "Tailwind CSS", "Razorpay", "Google Analytics"],
    steps: [
      { title: "Talk", text: "We learn about your business, your customers and what the site needs to do." },
      { title: "Design", text: "You see the design before we build, and we adjust it until it feels right." },
      { title: "Build", text: "We build the site and share previews as it comes together." },
      { title: "Launch", text: "We put it live, show you how to update it and stay available for support." },
    ],
    faqs: [
      {
        q: "How long does a website take?",
        a: "Most business websites go live in 1–3 weeks. Larger e-commerce stores take longer, and we give you a clear timeline before we start.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. We can keep your content and domain, and rebuild the site so it's faster, easier to use and easier to update.",
      },
      {
        q: "Do I own the website?",
        a: "Yes. Your code, your domain and your content belong to you.",
      },
    ],
    cta: "Hi Qubex360, I'd like a quote for a website.",
  },
  {
    id: "software",
    slug: "erp-software-development-guwahati",
    heading: "ERP & custom software for *your* business",
    metaTitle: "ERP & Custom Software Development in Guwahati",
    metaDescription:
      "Custom ERP, inventory, billing, school management and CRM software built around how your business works. Developed in Guwahati by Qubex360.",
    intro:
      "Registers, spreadsheets and five different apps slow you down. We build one system around the way your business actually runs, so your team spends less time on paperwork and more time on customers.",
    included: [
      { title: "Inventory & stock", text: "Live stock levels, purchase and sales tracking, and low-stock alerts." },
      { title: "Billing & GST", text: "Invoices, payments and GST-ready reports in a few clicks." },
      { title: "School & institute management", text: "Admissions, fees, attendance, exams and report cards in one place." },
      { title: "CRM & lead tracking", text: "Every enquiry, follow-up and customer conversation, so nothing slips through." },
      { title: "Staff roles & access", text: "Each person sees only what they need, with a record of who changed what." },
      { title: "Dashboards & reports", text: "The numbers you check every day, on one screen, without building spreadsheets." },
    ],
    forWho: [
      "Retailers and distributors managing stock across one or more locations",
      "Schools, colleges and coaching institutes",
      "Service businesses tracking bookings, staff and payments",
      "Teams that have outgrown spreadsheets and paper registers",
    ],
    tech: ["Laravel", "Next.js", "PostgreSQL", "MySQL", "REST APIs", "Cloud hosting"],
    steps: [
      { title: "Understand", text: "We sit with you and your team to see how work actually gets done today." },
      { title: "Plan", text: "We map the modules you need and agree on a phased plan and a fixed quote." },
      { title: "Build in phases", text: "You get a usable first version early, usually in 4–8 weeks, then we add to it." },
      { title: "Train & support", text: "We train your staff, move your existing data across and keep the system running." },
    ],
    faqs: [
      {
        q: "Why custom software instead of an off-the-shelf app?",
        a: "Ready-made tools make you change how you work. Custom software fits your process, and you're not paying for features you'll never use.",
      },
      {
        q: "Can you move our existing data into the new system?",
        a: "Yes. We can import data from spreadsheets and most existing software so you don't start from zero.",
      },
      {
        q: "Will it work on phones?",
        a: "Yes. The systems we build work in any browser, and we can add a mobile app if your team needs one.",
      },
    ],
    cta: "Hi Qubex360, I'd like to discuss custom software for my business.",
  },
  {
    id: "mobile",
    slug: "mobile-app-development-guwahati",
    heading: "Mobile app development for *Android* & iOS",
    metaTitle: "Mobile App Development in Guwahati (Flutter & React Native)",
    metaDescription:
      "Android and iOS apps built with Flutter or React Native and launched on the Play Store and App Store. Mobile app development in Guwahati by Qubex360.",
    intro:
      "Your customers live on their phones. We build Android and iOS apps from a single codebase with Flutter or React Native, so you get both platforms without paying for two separate apps.",
    included: [
      { title: "Android & iOS from one codebase", text: "One app that runs on both platforms, which keeps cost and updates simpler." },
      { title: "App design", text: "Screens designed for thumbs and small screens, tested on real devices." },
      { title: "Login, payments & notifications", text: "Sign-in with phone or Google, Razorpay or UPI payments and push notifications." },
      { title: "Admin panel", text: "A web dashboard to manage users, orders and content inside the app." },
      { title: "Store launch", text: "We prepare the listings and publish to the Google Play Store and Apple App Store." },
      { title: "Connected to your systems", text: "The app can share data with your website, ERP or existing software." },
    ],
    forWho: [
      "Shops and restaurants that want customers ordering from an app",
      "Schools and institutes that need a parent or student app",
      "Businesses whose field staff need an app for orders, visits or deliveries",
      "Founders turning an idea into a first version they can test",
    ],
    tech: ["Flutter", "React Native", "Firebase", "Laravel APIs", "Razorpay", "Push notifications"],
    steps: [
      { title: "Idea", text: "We talk through what the app should do and who will use it." },
      { title: "Design", text: "You see and tap through the screens before any code is written." },
      { title: "Build & test", text: "We build the app and share test versions you can install on your phone." },
      { title: "Launch", text: "We publish to the Play Store and App Store, then support updates." },
    ],
    faqs: [
      {
        q: "Flutter or React Native: which is better?",
        a: "Both build quality Android and iOS apps from one codebase. We'll suggest one based on your features, timeline and any existing systems.",
      },
      {
        q: "Will you publish the app to the stores?",
        a: "Yes. We prepare the listing, screenshots and store requirements, and publish under your own developer accounts.",
      },
      {
        q: "Can you add an app to my existing website or software?",
        a: "Yes. We can connect a new app to the website or system you already use, so everything stays in sync.",
      },
    ],
    cta: "Hi Qubex360, I'd like to discuss a mobile app.",
  },
  {
    id: "seo",
    slug: "seo-services-guwahati",
    heading: "SEO & Google visibility in *Guwahati*",
    metaTitle: "SEO Services in Guwahati: Local SEO & Google Business",
    metaDescription:
      "Local SEO, technical SEO and Google Business Profile management to help customers in Guwahati and Assam find you on Google. SEO by Qubex360.",
    intro:
      "When someone nearby searches for what you sell, you should be one of the first names they see. We fix what's holding your site back, keep your Google Business Profile active and build content that keeps ranking.",
    included: [
      { title: "Google Business Profile", text: "A complete, active profile so you show up on Maps and in local searches." },
      { title: "Local SEO", text: "Consistent listings and location pages so Google trusts where you are and what you do." },
      { title: "Technical SEO", text: "Fixing speed, broken links, indexing and mobile issues that hurt rankings." },
      { title: "Keyword research", text: "Finding the searches your customers actually make, not guesses." },
      { title: "Content that ranks", text: "Service pages and articles written for people first, and for Google second." },
      { title: "Monthly reports", text: "Plain-language updates on rankings, traffic and calls, sent on WhatsApp." },
    ],
    forWho: [
      "Local businesses that customers find by searching on Google or Maps",
      "Websites that get very few visitors from Google",
      "Businesses with a new website that needs to start ranking",
      "Anyone spending on ads who wants free traffic as well",
    ],
    tech: ["Google Search Console", "Google Business Profile", "Google Analytics", "Core Web Vitals", "Schema markup"],
    steps: [
      { title: "Audit", text: "We check your site, your Google profile and your competitors." },
      { title: "Fix", text: "We fix the technical problems first, because they hold everything else back." },
      { title: "Grow", text: "We publish content and build local signals month by month." },
      { title: "Report", text: "You get a simple monthly update showing what changed and what's next." },
    ],
    faqs: [
      {
        q: "How long does SEO take to work?",
        a: "Local changes like your Google Business Profile can help within weeks. Competitive searches usually take a few months of steady work.",
      },
      {
        q: "Can you guarantee the #1 position on Google?",
        a: "No one honestly can, because Google decides rankings. What we promise is clear work, regular reports and steady improvement.",
      },
      {
        q: "Do I need a new website for SEO?",
        a: "Not always. We can often improve your existing site. If it's holding you back, we'll tell you honestly.",
      },
    ],
    cta: "Hi Qubex360, I'd like help with SEO and Google visibility.",
  },
  {
    id: "marketing",
    slug: "digital-marketing-guwahati",
    heading: "Digital marketing that brings *real* customers",
    metaTitle: "Digital Marketing Agency in Guwahati: Meta & Google Ads",
    metaDescription:
      "Meta Ads, Google Ads, social media management and WhatsApp marketing for businesses in Guwahati and Assam, with clear tracking of every rupee. By Qubex360.",
    intro:
      "Likes are nice, but enquiries pay the bills. We plan, run and optimise campaigns across Meta, Google and WhatsApp, and track them end to end so you can see exactly what every rupee brings back.",
    included: [
      { title: "Meta Ads", text: "Facebook and Instagram campaigns aimed at people near you who are ready to buy." },
      { title: "Google Ads", text: "Show up at the top when someone searches for exactly what you sell." },
      { title: "Social media management", text: "Regular posts, reels and stories that keep your brand in front of customers." },
      { title: "WhatsApp marketing", text: "Broadcasts, offers and follow-ups sent where your customers already chat." },
      { title: "Creatives & copy", text: "Ad designs, short videos and copy made for your audience." },
      { title: "Tracking & reports", text: "Pixel and conversion tracking, with a monthly report in plain language." },
    ],
    forWho: [
      "Local businesses that want more calls, walk-ins and WhatsApp enquiries",
      "Online stores that want more sales from Instagram and Google",
      "Businesses that have tried boosting posts without clear results",
      "Brands launching a new product, branch or offer",
    ],
    tech: ["Meta Ads Manager", "Google Ads", "Meta Pixel", "Google Analytics", "WhatsApp Business", "Canva & video editing"],
    steps: [
      { title: "Goals", text: "We agree on what success means: calls, leads, sales or visits." },
      { title: "Set up", text: "We set up tracking, audiences and the first round of creatives." },
      { title: "Run & optimise", text: "We launch, watch the numbers daily and move budget to what works." },
      { title: "Report", text: "You get a monthly report showing spend, leads and cost per lead." },
    ],
    faqs: [
      {
        q: "How much should I spend on ads?",
        a: "It depends on your goals and your market. Many local businesses start small, see what works, and then increase the budget. We'll suggest a starting amount.",
      },
      {
        q: "Is the ad budget included in your fee?",
        a: "No. The ad budget is paid directly to Meta or Google from your account, so you always see exactly where it goes.",
      },
      {
        q: "How soon will I see results?",
        a: "Ads can bring enquiries within days of launch. The first few weeks are about testing, and results usually improve as we optimise.",
      },
    ],
    cta: "Hi Qubex360, I'd like to plan a marketing campaign for my business.",
  },
  {
    id: "design",
    slug: "logo-graphic-design-guwahati",
    heading: "Logo & graphic design that gets you *noticed*",
    metaTitle: "Logo & Graphic Design in Guwahati: Branding by Qubex360",
    metaDescription:
      "Logo design, brand identity, social media graphics, flyers, brochures and packaging for businesses in Guwahati and Assam. Graphic design by Qubex360.",
    intro:
      "People judge a business in seconds, often by its logo, its signboard or a single Instagram post. We design logos and graphics that look professional, feel like you and stay consistent everywhere your customers see you.",
    included: [
      { title: "Logo design", text: "A logo made for your business, shown in a few directions so you can pick the one that feels right." },
      { title: "Brand identity kit", text: "Your colours, fonts and logo versions in one simple guide, so everything stays consistent." },
      { title: "Social media graphics", text: "Post and story templates, festival greetings and offer creatives that match your brand." },
      { title: "Print design", text: "Business cards, flyers, brochures, menus, banners and standees, ready for your printer." },
      { title: "Packaging & labels", text: "Boxes, labels and stickers that stand out on the shelf and in delivery bags." },
      { title: "All the files you need", text: "Every design in print and web formats (PDF, PNG, SVG and source files), yours to keep." },
    ],
    forWho: [
      "New businesses that need a logo and a look before they launch",
      "Established businesses whose logo feels outdated or inconsistent",
      "Shops, restaurants and brands that post on social media every week",
      "Anyone who needs flyers, banners or packaging for an event or product",
    ],
    tech: ["Adobe Illustrator", "Adobe Photoshop", "Figma", "Adobe InDesign", "Canva templates"],
    steps: [
      { title: "Brief", text: "We learn about your business, your customers and the feel you want." },
      { title: "Concepts", text: "We share a few different design directions for you to react to." },
      { title: "Refine", text: "We polish the one you like until it feels exactly right." },
      { title: "Deliver", text: "You get every file and format you need, ready for print and web." },
    ],
    faqs: [
      {
        q: "How many logo options will I see?",
        a: "We start with a few different directions, then refine the one you like best. We agree the number of revisions in your quote, so there are no surprises.",
      },
      {
        q: "Will I own the logo and the files?",
        a: "Yes. Once the project is paid, the logo and all source files are yours, including the versions you need for print and web.",
      },
      {
        q: "Can you refresh my existing logo instead of starting over?",
        a: "Yes. If your logo already has recognition, we can modernise it while keeping what customers know.",
      },
    ],
    cta: "Hi Qubex360, I'd like help with a logo or graphic design.",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}

export function servicePageFor(id: string) {
  return servicePages.find((p) => p.id === id);
}
