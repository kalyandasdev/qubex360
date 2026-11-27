import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { site, whatsappLink } from "@/lib/site";

// Change this date whenever the policy text changes.
const UPDATED = "27 November 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your information.`,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy | ${site.name}`,
    description: `How ${site.name} collects, uses and protects your information.`,
    url: "/privacy",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <nav aria-label="Breadcrumb" className="text-sm text-ink-2">
          <Link href="/" className="hover:text-flame">Home</Link>
          <span className="mx-2 text-ink/30">/</span>
          <span className="text-ink">Privacy policy</span>
        </nav>
        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Privacy policy</h1>
        <p className="mt-3 text-sm text-ink-2">Last updated: {UPDATED}</p>

        <p className="mt-8 text-lg leading-relaxed text-ink-2">
          {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is a studio based in {site.city}, India. This page explains what
          information we collect when you use {site.url.replace("https://", "")}, why we collect it and what you can do about
          it. We keep it short and in plain language.
        </p>

        <Section title="What we collect">
          <p>
            <strong className="text-ink">Information you send us.</strong> When you fill in the contact form, it does not
            save anything on our servers. It opens WhatsApp with your message already written, and nothing is sent until
            you press send. If you send it, we receive your name, business name, the service you picked, your message and
            your WhatsApp number.
          </p>
          <p>
            <strong className="text-ink">Conversations.</strong> If you message or call us on WhatsApp or phone, we keep
            that conversation so we can reply and follow up on your project.
          </p>
          <p>
            <strong className="text-ink">Technical data.</strong> Like most websites, our hosting provider may
            automatically record basic technical details such as your IP address, browser type and the pages you visit,
            for security and to keep the site running.
          </p>
        </Section>

        <Section title="Cookies and tracking">
          <p>
            We do not currently use advertising or analytics cookies on this website. If we add tools such as Google
            Analytics or the Meta Pixel in future, we will update this page and explain what they collect.
          </p>
        </Section>

        <Section title="How we use your information">
          <ul className="list-disc space-y-2 pl-5">
            <li>To reply to your enquiry and send you a quote.</li>
            <li>To plan, deliver and support the work you ask us to do.</li>
            <li>To send updates about your project.</li>
            <li>To keep our website secure and working properly.</li>
          </ul>
          <p>We do not sell your information, and we do not send you marketing messages unless you ask for them.</p>
        </Section>

        <Section title="Who we share it with">
          <p>
            We only share information with services we need to run our business, such as WhatsApp (Meta) for messaging
            and our website hosting provider. These services handle data under their own privacy policies. We may also
            share information if the law requires us to.
          </p>
        </Section>

        <Section title="How long we keep it">
          <p>
            We keep enquiry and project conversations for as long as we need them to work with you, and for any period
            required by law, for example for invoices and tax records. You can ask us to delete your information at any
            time.
          </p>
        </Section>

        <Section title="Your rights">
          <p>
            Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask us what personal data we hold
            about you, ask us to correct or delete it, and withdraw consent you have given. To do any of this, message us
            on WhatsApp and we will respond as soon as we can.
          </p>
        </Section>

        <Section title="Children">
          <p>Our services are meant for businesses. We do not knowingly collect information from children.</p>
        </Section>

        <Section title="Changes to this policy">
          <p>If we change this policy, we will update this page and the date at the top.</p>
        </Section>

        <Section title="Contact us">
          <p>
            Questions about your privacy? Message us on{" "}
            <a href={whatsappLink("Hi Qubex360, I have a question about my privacy.")} target="_blank" rel="noopener noreferrer" className="font-semibold text-flame underline underline-offset-4">
              WhatsApp ({site.phoneDisplay})
            </a>
            . {site.name}, {site.city}, India.
          </p>
        </Section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
