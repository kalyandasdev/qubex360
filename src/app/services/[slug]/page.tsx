import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ServiceIllustration } from "@/components/Services";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";
import { services } from "@/lib/content";
import { getServicePage, servicePages } from "@/lib/servicePages";
import { site, whatsappLink } from "@/lib/site";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/services/${page.slug}` },
    openGraph: {
      title: `${page.metaTitle} | ${site.name}`,
      description: page.metaDescription,
      url: `/services/${page.slug}`,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: `${site.name}: ${page.metaTitle}` }],
    },
    twitter: { card: "summary_large_image", images: ["/twitter-image.png"] },
  };
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // The slug is URL data, so the content that depends on it sits behind Suspense.
  // All five pages are still prerendered at build time via generateStaticParams.
  return (
    <>
      <Header />
      <Suspense fallback={<main className="min-h-screen" />}>
        <ServiceBody params={params} />
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

async function ServiceBody({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const service = services.find((s) => s.id === page?.id);
  if (!page || !service) notFound();

  const others = servicePages.filter((p) => p.slug !== page.slug);
  const titleOf = (id: string) => services.find((s) => s.id === id)?.title ?? id;

  // Structured data so Google understands the service and its FAQs
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: page.metaDescription,
      areaServed: ["Guwahati", "Assam", "India"],
      provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
      url: `${site.url}/services/${page.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36">
          <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-sky/10 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-40 h-[28rem] w-[28rem] rounded-full bg-flame/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <nav aria-label="Breadcrumb" className="text-sm text-ink-2">
                <Link href="/" className="hover:text-flame">Home</Link>
                <span className="mx-2 text-ink/30">/</span>
                <Link href="/#services" className="hover:text-flame">Services</Link>
                <span className="mx-2 text-ink/30">/</span>
                <span className="text-ink">{service.title}</span>
              </nav>
              <p className="mb-3 mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-flame">
                <span className="h-px w-8 bg-flame" />
                Service {service.no}
              </p>
              <SplitText
                as="h1"
                text={page.heading}
                className="font-display text-[2.2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
              />
              <Reveal delay={0.2}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-2 sm:text-lg">{page.intro}</p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink(page.cta)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow-lg shadow-flame/30 transition-transform hover:scale-[1.03]"
                  >
                    Get a free quote on WhatsApp <span aria-hidden="true">→</span>
                  </a>
                  <Link
                    href="/#work"
                    className="inline-flex items-center justify-center rounded-full border border-ink/20 px-7 py-3.5 font-semibold transition-colors hover:border-ink"
                  >
                    See our work
                  </Link>
                </div>
              </Reveal>
            </div>
            <div className="hidden lg:col-span-5 lg:block">
              <ServiceIllustration id={page.id} />
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="relative bg-ink py-14 text-paper sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#b18cff]">
              <span className="h-px w-8 bg-flame" />
              What&apos;s included
            </p>
            <SplitText text="Everything you need, *handled.*" className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl" />
            <Stagger className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {page.included.map((item, k) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 transition-colors hover:border-flame/60 sm:p-6">
                    <span className="font-display text-sm font-bold text-[#b18cff]">{String(k + 1).padStart(2, "0")}</span>
                    <h2 className="mt-2 font-display text-lg font-bold sm:text-xl">{item.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-paper/65 sm:text-base">{item.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>

        {/* Who it's for + tech */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SplitText text="Who it's *for*" className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl" />
              <ul className="mt-6 space-y-3">
                {page.forWho.map((w) => (
                  <li key={w} className="flex gap-3 rounded-2xl border border-ink/10 bg-paper p-4 leading-relaxed text-ink-2">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">✓</span>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">Tools we use</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {page.tech.map((t) => (
                  <li key={t} className="rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
              <h2 className="mt-10 font-display text-2xl font-bold sm:text-3xl">How it works</h2>
              <ol className="mt-5 space-y-4">
                {page.steps.map((st, k) => (
                  <li key={st.title} className="flex gap-4">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-flame font-display text-sm font-bold text-white">{k + 1}</span>
                    <div>
                      <p className="font-display font-bold">{st.title}</p>
                      <p className="text-sm leading-relaxed text-ink-2">{st.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-ink/10 bg-paper-2 py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <SplitText text="Common *questions*" className="font-display text-[2rem] font-extrabold leading-[1.02] tracking-tight sm:text-5xl" />
            <div className="mt-8 space-y-3">
              {page.faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl border border-ink/10 bg-paper p-5 open:shadow-lg open:shadow-ink/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold">
                    {f.q}
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-paper-2 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA + other services */}
        <section className="bg-ink py-14 text-paper sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="rounded-[2rem] bg-brand p-8 text-white sm:p-12">
              <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">Let&apos;s talk about your project.</h2>
              <p className="mt-3 max-w-xl text-white/85 sm:text-lg">
                Tell us what you need on WhatsApp. We usually reply within a couple of hours and send a fixed quote within a day.
              </p>
              <a
                href={whatsappLink(page.cta)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition-transform hover:scale-[1.03]"
              >
                Chat on WhatsApp <span aria-hidden="true">→</span>
              </a>
            </div>

            <h2 className="mt-14 font-display text-2xl font-bold">Other services</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/services/${o.slug}`}
                    className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-paper/10 bg-paper/[0.04] p-5 font-semibold transition-colors hover:border-flame/60"
                  >
                    {titleOf(o.id)}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
