import Link from "next/link";
import { services } from "@/lib/content";
import { servicePageFor } from "@/lib/servicePages";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-7xl border-t border-paper/10 px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo light />
            <p className="mt-3 max-w-sm text-sm text-paper/60">
              {site.tagline}. Based in {site.city}.
            </p>
          </div>

          <nav className="md:col-span-5" aria-label="Services">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">Services</p>
            <ul className="mt-4 grid gap-2.5 text-sm text-paper/70 sm:grid-cols-2">
              {services.map((s) => {
                const page = servicePageFor(s.id);
                return page ? (
                  <li key={s.id}>
                    <Link href={`/services/${page.slug}`} className="hover:text-flame">
                      {s.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </nav>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">Company</p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-paper/70 md:grid-cols-1">
              <li><Link href="/#work" className="hover:text-flame">Work</Link></li>
              <li><Link href="/#faq" className="hover:text-flame">FAQ</Link></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-flame">WhatsApp</a></li>
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-flame">Instagram</a></li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/40 sm:flex-row sm:items-center sm:gap-6">
          <p>© {site.year} {site.name}. All rights reserved.</p>
          <Link href="/privacy" className="hover:text-flame">
            Privacy policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
