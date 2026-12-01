'use client';

import { useEffect, useState } from 'react';
import { fetchContent, waLink, type Lang, type SiteContent } from '@/lib/content';

/* ---------------- SVG icons ---------------- */

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function PhoneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
    </svg>
  );
}

function ClockIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}

function PinIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
    </svg>
  );
}

function CheckIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
    </svg>
  );
}

function LotusMark({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M24 6c3.5 5 5 9.5 5 14a5 5 0 0 1-10 0c0-4.5 1.5-9 5-14Z" fill="#d4af37" />
      <path d="M10 16c5.5 1.5 9.5 5 11.5 10.5a5.5 5.5 0 0 1-9.5 3.5C9.5 25.5 8.5 20.5 10 16Z" fill="#d4af37" opacity=".75" />
      <path d="M38 16c-5.5 1.5-9.5 5-11.5 10.5a5.5 5.5 0 0 0 9.5 3.5c2.5-4.5 3.5-9.5 2-14Z" fill="#d4af37" opacity=".75" />
      <path d="M6 32c6 3 12 4.5 18 4.5S36 35 42 32c-4 6-10 9-18 9S10 38 6 32Z" fill="#d4af37" opacity=".9" />
    </svg>
  );
}

function ServiceIcon({ icon, className = 'h-9 w-9' }: { icon: string; className?: string }) {
  switch (icon) {
    case 'oil':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3s6 6.2 6 10.5a6 6 0 1 1-12 0C6 9.2 12 3 12 3Z" />
          <path strokeLinecap="round" d="M9.5 13.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      );
    case 'lotion':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3h6M10 3v3.5h4V3M8 6.5h8l.8 13a2 2 0 0 1-2 2.1H9.2a2 2 0 0 1-2-2.1l.8-13Z" />
          <path strokeLinecap="round" d="M9.5 12h5" />
        </svg>
      );
    case 'bath':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" d="M8 4c0 1.5 1 1.8 1 3M12 3c0 1.5 1 1.8 1 3M16 4c0 1.5 1 1.8 1 3" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16a8 8 0 0 1-16 0Z" />
          <path strokeLinecap="round" d="M8 19h8" />
        </svg>
      );
    case 'nails':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l1.8 3.8 4.2.6-3 3 .7 4.1L12 12.6l-3.7 1.9.7-4.1-3-3 4.2-.6L12 3Z" />
          <path strokeLinecap="round" d="M5 19c1.5-1 3-1 4.5 0M14.5 19c1.5-1 3-1 4.5 0" />
        </svg>
      );
    case 'relax':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4c2.5 3 3.5 6 3.5 8.5a3.5 3.5 0 1 1-7 0C8.5 10 9.5 7 12 4Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 15c3 2 6 3 8 3s5-1 8-3c-2 3.5-5 5.5-8 5.5S6 18.5 4 15Z" />
        </svg>
      );
    case 'thai':
      return (
        <svg viewBox="0 0 24 24" {...{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, className, 'aria-hidden': true }}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4-3-6-6.5-6-10a6 6 0 1 1 12 0c0 3.5-2 7-6 10Z" />
          <path strokeLinecap="round" d="M12 21V11M12 15c-1.5-.5-2.5-1.5-3-3M12 13c1.5-.5 2.5-1.5 3-3" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------------- Page ---------------- */

export default function Home() {
  const [lang, setLang] = useState<Lang>('ar');
  const [data, setData] = useState<SiteContent | null>(null);
  const isAr = lang === 'ar';

  // Content lives in public/content.json (admin-editable); the defaults in
  // src/lib/content.ts are the fallback if the file is missing or broken.
  useEffect(() => {
    fetchContent().then(setData);
  }, []);

  useEffect(() => {
    if (!data) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = data.content[lang].dir;
  }, [lang, data]);

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <p className="font-display text-xl font-bold text-gold">…</p>
      </div>
    );
  }

  const t = data.content[lang];
  const { site, services, packages } = data;
  // Hero "from" price = cheapest priced package (99 with the default data).
  const priced = packages.filter((pk) => pk.price !== null);
  const fromPrice = priced.length ? Math.min(...priced.map((pk) => pk.price as number)) : 99;

  return (
    <div dir={t.dir} className="min-h-screen bg-ink font-body text-cream">
      {/* Top bar */}
      <div className="border-b border-gold/25 bg-coal">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-[13px] text-sand sm:justify-between">
          <span className="inline-flex items-center gap-2">
            <ClockIcon className="h-4 w-4 text-gold" />
            {t.topbar.hours}
          </span>
          <span className="hidden items-center gap-2 sm:inline-flex">
            <span className="inline-block rounded-sm border border-gold/50 px-1.5 py-0.5 text-[11px] font-bold text-gold">mada</span>
            {t.topbar.payment}
          </span>
          <a href={`tel:${site.phoneIntl}`} className="inline-flex items-center gap-2 font-bold text-gold" dir="ltr">
            <PhoneIcon className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gold/20 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-3">
            <LotusMark className="h-10 w-10 shrink-0" />
            <span className="leading-tight">
              <span className="block font-display text-lg font-bold text-gold sm:text-xl">
                {isAr ? site.shortAr : site.shortEn}
              </span>
              <span className="block text-[11px] tracking-wide text-sand/80">
                {isAr ? 'جدة — حي الصفا' : 'Jeddah — Al Safa'}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-cream/90 lg:flex">
            <a href="#services" className="transition hover:text-gold">{t.nav.services}</a>
            <a href="#prices" className="transition hover:text-gold">{t.nav.prices}</a>
            <a href="#why" className="transition hover:text-gold">{t.nav.why}</a>
            <a href="#location" className="transition hover:text-gold">{t.nav.location}</a>
            <a href="#contact" className="transition hover:text-gold">{t.nav.contact}</a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <div className="flex overflow-hidden rounded-full border border-gold/50 text-xs font-bold">
              <button
                onClick={() => setLang('ar')}
                className={`px-3 py-1.5 transition ${isAr ? 'bg-gold text-ink' : 'text-gold hover:bg-gold/10'}`}
                aria-pressed={isAr}
              >
                عربي
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 transition ${!isAr ? 'bg-gold text-ink' : 'text-gold hover:bg-gold/10'}`}
                aria-pressed={!isAr}
              >
                EN
              </button>
            </div>
            <a
              href={waLink(lang, site.waNumber)}
              target="_blank"
              rel="noopener"
              className="hidden items-center gap-2 rounded-sm bg-[#25d366] px-4 py-2 text-sm font-bold text-white shadow-lg shadow-black/40 transition hover:brightness-110 sm:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t.nav.book}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.heroImage}
            alt={isAr ? site.nameAr : site.nameEn}
            className="h-full w-full object-cover"
          />
          <div className="hero-shade absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:py-28">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/40 px-4 py-1.5 text-xs font-bold tracking-wide text-gold-light sm:text-sm">
            ✦ {t.hero.eyebrow} ✦
          </p>
          <h1 className="font-display mx-auto max-w-3xl text-4xl leading-snug font-bold text-gold-grad sm:text-6xl sm:leading-snug">
            {t.hero.title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={waLink(lang, site.waNumber)}
              target="_blank"
              rel="noopener"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#25d366] px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-black/50 transition hover:brightness-110 sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.hero.ctaBook}
            </a>
            <a
              href={`tel:${site.phoneIntl}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border-2 border-gold bg-black/40 px-7 py-3.5 text-base font-bold text-gold transition hover:bg-gold hover:text-ink sm:w-auto"
            >
              <PhoneIcon className="h-5 w-5" />
              {t.hero.ctaCall}
            </a>
          </div>

          <div className="mt-8 inline-flex flex-col items-center gap-1 rounded-sm border border-gold/40 bg-black/50 px-6 py-3">
            <span className="text-xs text-sand">{t.hero.priceFrom}</span>
            <span className="font-display text-3xl font-bold text-gold" dir="ltr">
              {fromPrice} <span className="text-lg">{t.hero.currency}</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-cream/85">
            {t.hero.badges.map((b) => (
              <span key={b} className="inline-flex items-center gap-1.5">
                <CheckIcon className="h-4 w-4 text-gold" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="gold-rule" />

      {/* Services */}
      <section id="services" className="sheen mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">{t.services.title}</h2>
          <div className="gold-rule mx-auto mt-4 w-24" />
          <p className="mx-auto mt-4 max-w-xl text-sand/90">{t.services.subtitle}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.id}
              className="group rounded-sm border border-gold/25 bg-bark p-6 transition hover:border-gold/70 hover:shadow-xl hover:shadow-gold/10"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-ink">
                <ServiceIcon icon={s.icon} className="h-8 w-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-cream">{s.name[lang]}</h3>
              <p className="mt-2 text-sm leading-relaxed text-sand/85">{s.desc[lang]}</p>
              {s.priceNote && (
                <p className="mt-3 inline-block rounded-sm bg-gold/15 px-2.5 py-1 text-xs font-bold text-gold-light">
                  {s.priceNote[lang]}
                </p>
              )}
              <a
                href={waLink(lang, site.waNumber)}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-gold transition hover:text-gold-light"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.services.bookService}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="prices" className="border-y border-gold/20 bg-coal">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">{t.pricing.title}</h2>
            <div className="gold-rule mx-auto mt-4 w-24" />
            <p className="mx-auto mt-4 max-w-xl text-sand/90">{t.pricing.subtitle}</p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <article
                key={p.id}
                className={`relative flex flex-col rounded-sm border p-6 ${
                  p.featured
                    ? 'border-gold bg-gradient-to-b from-gold/20 to-bark shadow-xl shadow-gold/15'
                    : 'border-gold/25 bg-bark'
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-ink">
                    {t.pricing.popular}
                  </span>
                )}
                <h3 className="font-display text-lg leading-snug font-bold text-cream">{p.name[lang]}</h3>
                <p className="mt-1 text-xs text-sand/80">{p.duration[lang]}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-sand/85">{p.desc[lang]}</p>
                <div className="mt-5 border-t border-gold/20 pt-4 text-center">
                  {p.price === null ? (
                    <span className="font-display text-2xl font-bold text-gold">{t.pricing.enquiry}</span>
                  ) : (
                    <>
                      <span className="font-display text-4xl font-bold text-gold" dir="ltr">
                        {p.price}
                      </span>
                      <span className="ms-1 text-sm font-bold text-gold-light">{t.pricing.currency}</span>
                      <span className="block text-xs text-sand/70">{t.pricing.perSession}</span>
                    </>
                  )}
                </div>
                <a
                  href={waLink(lang, site.waNumber)}
                  target="_blank"
                  rel="noopener"
                  className={`mt-5 inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-bold transition ${
                    p.featured
                      ? 'bg-gold text-ink hover:brightness-110'
                      : 'border border-gold/60 text-gold hover:bg-gold hover:text-ink'
                  }`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t.pricing.book}
                </a>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-sand/70">{t.pricing.note}</p>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">{t.why.title}</h2>
            <div className="gold-rule mt-4 w-24" />
            <p className="mt-4 text-sand/90">{t.why.subtitle}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {t.why.items.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-bold text-cream">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-sand/85">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-2 rounded-sm border border-gold/40" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={site.spaImage}
              alt={isAr ? 'أجواء السبا' : 'Spa atmosphere'}
              className="relative aspect-[4/3] w-full rounded-sm object-cover"
              loading="lazy"
            />
            <div className="absolute bottom-4 start-4 rounded-sm bg-ink/85 px-4 py-3 backdrop-blur">
              <p className="flex items-center gap-2 text-sm font-bold text-gold">
                <ClockIcon className="h-4 w-4" />
                {t.location.hours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="border-y border-gold/20 bg-coal">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gold sm:text-4xl">{t.location.title}</h2>
            <div className="gold-rule mx-auto mt-4 w-24" />
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            <div className="rounded-sm border border-gold/25 bg-bark p-6">
              <h3 className="flex items-center gap-2 font-bold text-gold">
                <PinIcon className="h-5 w-5" />
                {t.location.addressLabel}
              </h3>
              <p className="mt-3 leading-relaxed text-cream/90">{t.location.address}</p>
              <p className="mt-1 text-sm text-sand/80">{t.location.city}</p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-sm font-bold text-ink transition hover:brightness-110"
              >
                <PinIcon className="h-4 w-4" />
                {t.location.mapsButton}
              </a>
            </div>
            <div className="grid gap-5">
              <div className="rounded-sm border border-gold/25 bg-bark p-6">
                <h3 className="flex items-center gap-2 font-bold text-gold">
                  <ClockIcon className="h-5 w-5" />
                  {t.location.hoursLabel}
                </h3>
                <p className="mt-3 text-lg font-bold text-cream">{t.location.hours}</p>
              </div>
              <div className="rounded-sm border border-gold/25 bg-bark p-6">
                <h3 className="flex items-center gap-2 font-bold text-gold">
                  <PhoneIcon className="h-5 w-5" />
                  {t.location.phoneLabel}
                </h3>
                <a href={`tel:${site.phoneIntl}`} className="mt-3 block text-2xl font-bold tracking-wide text-cream" dir="ltr">
                  {site.phoneDisplay}
                </a>
                <p className="mt-2 text-sm text-sand/80">
                  {t.location.paymentLabel}: {t.location.payment}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="sheen mx-auto max-w-6xl px-4 py-16 text-center sm:py-20">
        <LotusMark className="mx-auto h-14 w-14" />
        <h2 className="font-display mt-4 text-3xl font-bold text-gold sm:text-4xl">{t.contact.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-sand/90">{t.contact.subtitle}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={waLink(lang, site.waNumber)}
            target="_blank"
            rel="noopener"
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#25d366] px-8 py-4 text-base font-bold text-white shadow-xl shadow-black/50 transition hover:brightness-110 sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {t.contact.waButton}
          </a>
          <a
            href={`tel:${site.phoneIntl}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm border-2 border-gold px-8 py-4 text-base font-bold text-gold transition hover:bg-gold hover:text-ink sm:w-auto"
          >
            <PhoneIcon className="h-5 w-5" />
            {t.contact.callButton} — <span dir="ltr">{site.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gold/25 bg-coal">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <LotusMark className="h-10 w-10" />
              <span className="font-display text-lg font-bold text-gold">
                {isAr ? site.shortAr : site.shortEn}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-sand/85">{t.footer.tagline}</p>
          </div>
          <div>
            <h3 className="font-bold text-gold">{t.footer.quickLinks}</h3>
            <ul className="mt-3 space-y-2 text-sm text-sand/85">
              <li><a href="#services" className="transition hover:text-gold">{t.nav.services}</a></li>
              <li><a href="#prices" className="transition hover:text-gold">{t.nav.prices}</a></li>
              <li><a href="#why" className="transition hover:text-gold">{t.nav.why}</a></li>
              <li><a href="#location" className="transition hover:text-gold">{t.nav.location}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gold">{t.footer.contactTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-sand/85">{t.location.address}</p>
            <a href={`tel:${site.phoneIntl}`} className="mt-2 block font-bold text-cream" dir="ltr">
              {site.phoneDisplay}
            </a>
            <p className="mt-1 text-sm text-sand/80">{t.location.hours}</p>
          </div>
        </div>
        <div className="border-t border-gold/15 py-4 text-center text-xs text-sand/70">
          © {new Date().getFullYear()} {isAr ? site.nameAr : site.nameEn} — {t.footer.rights}
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={waLink(lang, site.waNumber)}
        target="_blank"
        rel="noopener"
        aria-label="WhatsApp"
        className="fixed bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-2xl shadow-black/60 transition hover:scale-105 end-5"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
