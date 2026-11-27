// Central place for business details. Edit these and the whole site updates.
export const site = {
  name: "Qubex360",
  tagline: "One step for every digital solution",
  description:
    "Qubex360 is a Guwahati-based studio building websites, mobile apps, ERP & custom software, designing logos and graphics, and running SEO and digital marketing for businesses across Assam and India.",
  // The live address. On Vercel this is the project's production domain
  // (the .vercel.app address now, qubex360.com once the domain is connected),
  // so link previews, the sitemap and canonical links always point somewhere
  // that actually loads. Set NEXT_PUBLIC_SITE_URL to override it.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://qubex360.com"),
  city: "Guwahati, Assam",
  // WhatsApp number in international format, digits only (e.g. 919876543210)
  whatsapp: "917099703530",
  phoneDisplay: "+91 70997 03530",
  email: "hello@qubex360.com",
  // Hidden until the mailbox is set up. Change to true to show it on the site.
  showEmail: false,
  hours: "Mon – Sat, 10 AM – 8 PM",
  instagram: "https://www.instagram.com/qubex360",
  year: 2026, // copyright year in the footer
};

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
