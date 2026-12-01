# Lamsat Massage Center — Build Report

**Client:** Lamsat Somuah Al Rafahia Massage — Jeddah, Al Safa, Umm Al Qura Street (behind Al Haram Center), Makkah, Saudi Arabia
**Phone/WhatsApp:** 0545266935 · **Hours:** 24 hours · **Payment:** Cash + Mada
**Date built:** 2026-12-01
**Status:** ✅ Production build passes locally. NOT yet on GitHub / Vercel (needs user action — see below).

## What was built

Next.js 16 (App Router) + React 19 + Tailwind 4, fully static, Arabic-first (RTL) with an English toggle.

- **Design:** luxury gold (#d4af37) on near-black/brown, Amiri + Cairo + Playfair Display fonts, gold lotus mark, sharp/low-rounded corners, mobile-first.
- **Sections:** top bar (24h + Mada/Cash + phone) · sticky header with AR | EN toggle · hero (spa photo, price-from 99 SAR, WhatsApp + Call CTAs) · 6 services · 4 pricing packages · Why us (6 reasons + spa photo) · Location & hours (Google Maps link) · Contact CTA · footer · floating WhatsApp button.
- **Services (6):** Oil massage, Lotion massage, Moroccan bath, Pedicure & manicure (**price on enquiry** — no price was given), Relax massage, Thai massage.
- **Prices (SAR, fixed):** 45-min massage **99** · 60-min massage **120** · Moroccan bath **100** · Combo (45-min massage + Moroccan bath) **220** (featured as most popular).
- **WhatsApp:** every booking button links to `wa.me/966545266935` with a prefilled message (Arabic or English, matching the toggle). Phone links use `tel:+966545266935`.
- **Google Maps:** button links to a Maps search for the shop name in Al Safa, Jeddah (shop is listed on Google Maps).

## Files

| File | Purpose |
|---|---|
| `src/lib/content.ts` | **Single source of truth** — all text (AR + EN), services, packages, prices, phone, links. Edit here to change anything. |
| `src/app/page.tsx` | Full page (client component): all sections, AR/EN toggle, RTL/LTR switching. |
| `src/app/layout.tsx` | Root layout, metadata (AR + EN), Google Fonts (Amiri, Cairo, Playfair Display). |
| `src/app/globals.css` | Tailwind 4 theme: gold/dark palette, display/body fonts, gold-gradient text, sheen pattern. |
| `package.json` | Next 16.4.6, React 19, Tailwind 4. Scripts: `dev`, `build`, `start`, `lint`. |

Hero image: Unsplash `photo-1544161515-4ab6ce6db874` (spa massage, verified HTTP 200). Secondary: `photo-1600334129128-685c5582fd35` (verified 200). Plain `<img>` tags (no next/image remote config needed).

## Verification (2026-12-01)

- `npm run build` — ✅ Compiled successfully (Turbopack, 9.1s), TypeScript passed, `/` prerendered as static.
- Production server (`npm run start`, port 3100) — ✅ HTTP 200, 62 KB HTML. Verified in the rendered page: Arabic shop name, prices 99/120/220, `wa.me/966545266935`, phone 0545266935, all 6 services, "price on enquiry", 24-hour note, Google Maps link, hero image URL, `dir="rtl"`.

## Build problems found & fixed

1. **node_modules was incomplete** (no `.bin`, `next` binary missing) — fixed with `npm install`.
2. **Corrupt SWC native binary** (`next-swc.linux-x64-gnu.node` had "missing section headers") — `next build` crashed with `Bus error` before compiling. Fixed with a clean reinstall (`rm -rf node_modules package-lock.json && npm install`); the fresh binary is intact and the build passes.

## How to run it

```sh
cd ~/workspace/lamsat-massage
npm run dev      # local dev on http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Still needed (user action)

1. **GitHub repo** — create `skbantu22/lamsat-massage` (GitHub App cannot create repos; create via GitHub web UI, then push this folder's contents to `main`).
2. **Vercel** — import the repo into team "ontu's projects"; auto-deploy on push to main. No `GITHUB_TOKEN`/env vars needed (static site, no admin).
3. **Domain** — not bought yet; use the Vercel link first.
4. **Optional, later:** real shop photos (currently Unsplash stock), exact Google Maps place link (currently a name search), pedicure & manicure price (currently "price on enquiry").
