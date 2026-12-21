# Lukas Møller — Personlig træner

Hjemmeside til personlig træning i Viborg. Book en PT til 450 kr. (betales efter bekræftelse), køb 5 træninger til 1.900 kr. via Stripe, eller send en forespørgsel om Online Coaching til 799 kr./md.

## Kom i gang

```bash
npm install
npm run dev
```

Åbn [http://localhost:3000](http://localhost:3000). Brug `npm run dev -- -p 3001`, hvis port 3000 allerede er i brug.

Kopiér `.env.example` til `.env.local` og udfyld nøglerne nedenfor, når du vil sende rigtig mail. Live Stripe Checkout er aktiv: PT betales efter bekræftelse, 5-klip kan betales via Stripe, VFG-medlemspris verificeres server-side, og Online Coaching er stadig en forespørgsel.

## Sider

- `/` — Forside
- `/ydelser` — Personlig træning, klippekort og Online Coaching
- `/booking` — Book 1 PT (dato/tid, betales efter bekræftelse), køb 5 træninger via Stripe, eller send Online Coaching-forespørgsel
- `/om` — Om træneren
- `/faq` — Spørgsmål
- `/kontakt` — Kontakt
- `/blueprint` — English sales page for the $19 USD 12-Week Hypertrophy Blueprint
- `/blueprint/success` — Verified instant download after Stripe Checkout
- `/links` — Mobile-first link-in-bio page for TikTok, Instagram, and YouTube
- `/en` — English version of the site (also `/en/ydelser`, `/en/booking`, …). International visitors see 1:1 Online Coaching only, priced at $149/month.
- `/?lang=en` — redirects to `/en`
- `/admin` — Kun hvis `ADMIN_PASSWORD` er sat (ellers 404)

`lukasmoller.dk` defaults to Danish. `lukasmoller.com` defaults to English by sending public pages to `/en`, unless the visitor explicitly switches to Danish. Sprogvalg gemmes i `localStorage` (`lm_lang`) og en cookie. Direkte engelske links: `https://lukasmoller.com` eller `https://lukasmoller.dk/en`.

## Tilpasning

Ret navn, priser, adresse og kontakt i:

- `src/lib/utils.ts` — brand, email, telefon, træningssted
- `src/lib/commerce.ts` — aflysning, moms, virksomhed
- `src/lib/products.ts` — ydelser og priser
- `src/lib/availability.ts` — ledige tider til PT

## Miljøvariabler

Alle navne står i `.env.example`.

| Variabel | Påkrævet live? | Bruges til |
|---|---|---|
| `RESEND_API_KEY` | Ja, ellers 503 på formularer | Booking + kontakt-mail |
| `NEXT_PUBLIC_SITE_URL` | Ja til SEO | `metadataBase`, sitemap, robots, Open Graph |
| `DATABASE_URL` | Nej (ja til Stripe/klippekort) | PostgreSQL til bookinger, ordrer, klip |
| `BOOKINGS_NOTIFY_EMAIL` | Nej | TO-adresse (default: `lukasmoller2000@gmail.com`) |
| `RESEND_FROM_EMAIL` | Nej | FROM-adresse (default: Resend test-afsender) |
| `PAYMENTS_ENABLED` | Ja til Checkout | Skal være `true` sammen med Stripe-nøgler. Live Checkout er aktiv |
| `STRIPE_MODE` | Nej | Default `test`. `live` kun i produktion + `sk_live_` / `pk_live_` |
| `STRIPE_SECRET_KEY` | Ja til Checkout | Checkout |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Nej | Mode-validering. Hosted Checkout behøver den ikke i browseren |
| `STRIPE_WEBHOOK_SECRET` | Ja til webhook | Webhook-signatur |
| `STRIPE_PRICE_PT_SINGLE` / `STRIPE_PRICE_PT_5_CLIP` | Nej | Stripe Price IDs. Server-pris er 450 kr. (45.000 øre) / 1.900 kr. (190.000 øre). VFG: 350 kr. / 1.600 kr. Price-objektets `unit_amount` skal matche, ellers afviser webhook betalingen. |
| `STRIPE_PRICE_HYPERTROPHY_BLUEPRINT` | Ja til `/blueprint` checkout i test. Live falder tilbage til `price_1UosG9ABNXfHu3onCg29FaYW` | $19 USD one-time Price ID for the Hypertrophy Blueprint. Product: `prod_VqZOphrONjUdQE`. |
| `ADMIN_PASSWORD` | Nej | `/admin`. Min. 8 tegn. Uden kode: 404 |
| `COMPANY_CVR` / `COMPANY_ADDRESS` | Nej | Vises kun hvis udfyldt |
| `VAT_REGISTERED` | Nej | Default `false` — ingen moms på prisen |

Der er **ingen** separat `SITE_URL`. Uden `RESEND_API_KEY` returnerer `/api/bookings` og `/api/contact` **503** — der vises aldrig falsk success. Booking/kontakt kører som e-mail-forespørgsel. Live Stripe Checkout er aktiv (PT efter bekræftelse, 5-klip direkte, VFG-pris server-side; Online Coaching er stadig forespørgsel). Success-URL fra Stripe er **ikke** bevis for betaling.

### Hvad du skal sætte i Vercel

Vercel → Project → **Settings** → **Environment Variables**. Sæt mindst Production (gerne også Preview).

1. **`RESEND_API_KEY`** — Gratis på [resend.com/api-keys](https://resend.com/api-keys).
2. **`NEXT_PUBLIC_SITE_URL`** — Dit rigtige public URL, fx `https://lukasmoller.dk`.
3. **`DATABASE_URL`** — Neon eller Vercel Postgres. Upoolet string med `sslmode=require`. Påkrævet til Stripe/klippekort.
4. Stripe-nøgler til live Checkout. PT betales efter bekræftelse; 5-klip kan betales via Stripe. Online Coaching er stadig forespørgsel.
5. **`STRIPE_PRICE_HYPERTROPHY_BLUEPRINT`** — Production: `price_1UosG9ABNXfHu3onCg29FaYW`. Live mode can fall back to that ID if the env is empty. Preview/test needs a test-mode Price ID.

Efter nye env vars: redeploy. Prisma-klienten genereres i `postinstall` og i `npm run build`.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Resend · Prisma (valgfri) · Stripe Checkout (valgfri)
