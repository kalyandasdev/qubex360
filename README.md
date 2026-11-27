# Qubex360 website

Agency website for Qubex360 — Next.js 16 (App Router) + Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Edit your details

- `src/lib/site.ts` — WhatsApp number, phone, email, domain, hours, Instagram. **Replace the `TODO` values** (WhatsApp number especially, every button uses it).
- `src/lib/content.ts` — services, project cards, process steps and FAQ text.
- `src/components/` — one file per section (Hero, Services, Work, Process, About, Faq, Contact, Footer).

## Notes

- The contact form opens WhatsApp with the visitor's message pre-filled, so there's no backend or email setup needed.
- Project cards use a placeholder browser mock. Drop real screenshots into `public/` and swap them in `Work.tsx`.
- The font (Indie Flower) loads via `next/font/google`, so the first build needs internet.
