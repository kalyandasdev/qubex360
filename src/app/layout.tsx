import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { site } from "@/lib/site";
import { MotionProvider } from "@/components/motion";
import "./globals.css";

// One font for the whole site (headings and body text).
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Websites, Apps, Branding, SEO & Digital Marketing in Guwahati`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "website development Guwahati",
    "web design Assam",
    "ERP software Guwahati",
    "mobile app development Guwahati",
    "Flutter app development",
    "React Native app development",
    "logo design Guwahati",
    "graphic design Assam",
    "SEO Guwahati",
    "digital marketing Assam",
    "Qubex360",
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: site.url,
  ...(site.showEmail ? { email: site.email } : {}),
  areaServed: ["Guwahati", "Assam", "India"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Guwahati",
    addressRegion: "Assam",
    addressCountry: "IN",
  },
  openingHours: "Mo-Sa 10:00-20:00",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <MotionProvider>{children}</MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
