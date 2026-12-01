'use client';

import { useEffect, useState } from 'react';
import {
  fetchContent,
  SERVICE_ICONS,
  type Lang,
  type LangContent,
  type Package,
  type Service,
  type SiteContent,
} from '@/lib/content';

/* Admin panel: password login, then edit everything — services, packages,
 * site settings and all Arabic + English text — and save by committing
 * public/content.json to GitHub (the Vercel project redeploys from the
 * repo). If the server has no GITHUB_TOKEN the save endpoint says so
 * plainly and saves nothing. Design matches the site: dark ink + gold. */

type Section = 'services' | 'packages' | 'site' | 'text';

const SECTIONS: { id: Section; label: string; hint: string }[] = [
  { id: 'services', label: 'Services', hint: 'Names, descriptions & icons' },
  { id: 'packages', label: 'Packages & Prices', hint: 'Prices, durations & featured' },
  { id: 'site', label: 'Site Settings', hint: 'Phone, WhatsApp & address' },
  { id: 'text', label: 'Text (AR + EN)', hint: 'Hero, sections & footer' },
];

const ICON_LABELS: Record<Service['icon'], string> = {
  oil: 'Oil drop',
  lotion: 'Lotion bottle',
  bath: 'Moroccan bath',
  nails: 'Nails / star',
  relax: 'Relax / lotus',
  thai: 'Thai / leaf',
};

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

const inputCls =
  'mt-1 w-full rounded-sm border border-gold/30 bg-coal px-3 py-2 text-sm text-cream outline-none placeholder:text-sand/40 focus:border-gold';
const labelCls = 'block text-xs font-bold uppercase tracking-wide text-sand/80';
const cardCls = 'rounded-sm border border-gold/25 bg-bark p-5 shadow-sm';
const cardTitleCls = 'font-display text-lg font-bold text-gold';

function ArEnInput({
  label,
  valueAr,
  valueEn,
  onAr,
  onEn,
}: {
  label: string;
  valueAr: string;
  valueEn: string;
  onAr: (v: string) => void;
  onEn: (v: string) => void;
}) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <input
        className={inputCls}
        value={valueAr}
        dir="rtl"
        placeholder="العربية"
        onChange={(e) => onAr(e.target.value)}
      />
      <input
        className={`${inputCls} mt-2`}
        value={valueEn}
        dir="ltr"
        placeholder="English"
        onChange={(e) => onEn(e.target.value)}
      />
    </div>
  );
}

function ArEnArea({
  label,
  valueAr,
  valueEn,
  onAr,
  onEn,
  rows = 2,
}: {
  label: string;
  valueAr: string;
  valueEn: string;
  onAr: (v: string) => void;
  onEn: (v: string) => void;
  rows?: number;
}) {
  return (
    <div>
      <span className={labelCls}>{label}</span>
      <textarea
        rows={rows}
        className={inputCls}
        value={valueAr}
        dir="rtl"
        placeholder="العربية"
        onChange={(e) => onAr(e.target.value)}
      />
      <textarea
        rows={rows}
        className={`${inputCls} mt-2`}
        value={valueEn}
        dir="ltr"
        placeholder="English"
        onChange={(e) => onEn(e.target.value)}
      />
    </div>
  );
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [content, setContent] = useState<SiteContent | null>(null);
  const [savedJson, setSavedJson] = useState('');
  const [section, setSection] = useState<Section>('services');
  const [openServiceId, setOpenServiceId] = useState<string | null>(null);
  const [openPackageId, setOpenPackageId] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    hasToken: boolean;
    owner: string;
    repo: string;
    branch: string;
    loggedIn?: boolean;
  } | null>(null);
  const [saveMsg, setSaveMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const dirty = content ? JSON.stringify(content) !== savedJson : false;

  useEffect(() => {
    // If a session cookie already exists, the server confirms it via the
    // status endpoint and a logged-in admin lands straight in the panel.
    fetchContent().then((c) => {
      setContent(c);
      setSavedJson(JSON.stringify(c));
      setLoading(false);
    });
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((s) => {
        setStatus(s);
        if (s && s.loggedIn) setLoggedIn(true);
      })
      .catch(() => setStatus(null));
  }, []);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setLoginError(data.error || 'Login failed.');
      return;
    }
    setLoggedIn(true);
    setPassword('');
  };

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    setLoggedIn(false);
  };

  const save = async () => {
    if (!content) return;
    setSaving(true);
    setSaveMsg(null);
    try {
      const res = await fetch('/api/admin/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        commitSha?: string;
        commitUrl?: string;
        note?: string;
      };
      if (!res.ok || !data.ok) {
        setSaveMsg({ ok: false, text: data.error || 'Save failed.' });
      } else {
        setSavedJson(JSON.stringify(content));
        setSaveMsg({
          ok: true,
          text: `Saved! Committed to GitHub (${(data.commitSha || '').slice(0, 7)}). ${data.note || ''}`,
        });
      }
    } catch (err) {
      setSaveMsg({ ok: false, text: `Save failed: ${err instanceof Error ? err.message : String(err)}` });
    } finally {
      setSaving(false);
    }
  };

  /* ---- content updaters ---- */
  const patchSite = (patch: Partial<SiteContent['site']>) =>
    setContent((c) => (c ? { ...c, site: { ...c.site, ...patch } } : c));

  const patchService = (id: string, patch: Partial<Service>) =>
    setContent((c) =>
      c ? { ...c, services: c.services.map((s) => (s.id === id ? { ...s, ...patch } : s)) } : c
    );

  const patchPackage = (id: string, patch: Partial<Package>) =>
    setContent((c) =>
      c ? { ...c, packages: c.packages.map((p) => (p.id === id ? { ...p, ...patch } : p)) } : c
    );

  const patchText = (lang: Lang, section: keyof LangContent, key: string, value: string) =>
    setContent((c) => {
      if (!c) return c;
      const next = JSON.parse(JSON.stringify(c)) as SiteContent;
      const sec = next.content[lang][section] as unknown as Record<string, unknown>;
      if (typeof sec[key] === 'string') sec[key] = value;
      return next;
    });

  const patchWhyItem = (lang: Lang, index: number, key: 'title' | 'desc', value: string) =>
    setContent((c) => {
      if (!c) return c;
      const next = JSON.parse(JSON.stringify(c)) as SiteContent;
      if (next.content[lang].why.items[index]) {
        next.content[lang].why.items[index][key] = value;
      }
      return next;
    });

  const patchBadges = (lang: Lang, value: string) =>
    setContent((c) => {
      if (!c) return c;
      const next = JSON.parse(JSON.stringify(c)) as SiteContent;
      next.content[lang].hero.badges = value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return next;
    });

  const addService = () => {
    const id = `svc-${Date.now()}`;
    const svc: Service = {
      id,
      icon: 'oil',
      name: { ar: 'خدمة جديدة', en: 'New service' },
      desc: { ar: '', en: '' },
    };
    setContent((c) => (c ? { ...c, services: [...c.services, svc] } : c));
    setOpenServiceId(id);
  };

  const removeService = (id: string) => {
    if (!window.confirm('Remove this service?')) return;
    setContent((c) => (c ? { ...c, services: c.services.filter((s) => s.id !== id) } : c));
    setOpenServiceId((o) => (o === id ? null : o));
  };

  const addPackage = () => {
    const id = `pkg-${Date.now()}`;
    const pkg: Package = {
      id,
      name: { ar: 'باقة جديدة', en: 'New package' },
      duration: { ar: 'جلسة واحدة', en: 'One session' },
      desc: { ar: '', en: '' },
      price: 100,
    };
    setContent((c) => (c ? { ...c, packages: [...c.packages, pkg] } : c));
    setOpenPackageId(id);
  };

  const removePackage = (id: string) => {
    if (!window.confirm('Remove this package?')) return;
    setContent((c) => (c ? { ...c, packages: c.packages.filter((p) => p.id !== id) } : c));
    setOpenPackageId((o) => (o === id ? null : o));
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink">
        <p className="font-display text-lg font-bold text-gold">Loading…</p>
      </main>
    );
  }

  if (!loggedIn) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink px-4 py-8">
        <form
          onSubmit={login}
          className="w-full max-w-sm rounded-sm border border-gold/30 bg-bark p-8 text-center shadow-2xl"
        >
          <LotusMark className="mx-auto h-14 w-14" />
          <h1 className="font-display mt-4 text-2xl font-bold text-gold">Lamsat Massage</h1>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.3em] text-sand/70">
            Admin Login
          </p>
          <span className="gold-rule mx-auto mt-3 block w-10" />
          <p className="mt-3 text-sm text-sand/85">
            Sign in to manage services, prices and site text.
          </p>
          <label className="mt-6 block text-left text-sm font-bold text-cream">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputCls}
              placeholder="Password"
              autoFocus
            />
          </label>
          {loginError && (
            <p className="mt-3 rounded-sm bg-red-900/40 px-3 py-2 text-left text-sm font-bold text-red-300">
              {loginError}
            </p>
          )}
          <button
            type="submit"
            className="mt-5 w-full rounded-sm bg-gold py-3 font-display text-base font-bold text-ink transition hover:brightness-110"
          >
            Login
          </button>
          <p className="mt-4 rounded-sm border border-gold/30 bg-coal px-3 py-2 text-left text-xs leading-relaxed text-sand/85">
            Default password: <b className="text-gold">admin123</b> — the owner must change it
            (set ADMIN_PASSWORD in Vercel → Settings → Environment Variables, then redeploy).
          </p>
          <a href="/" className="mt-3 block text-sm font-bold text-gold">
            ← Back to the website
          </a>
        </form>
      </main>
    );
  }

  if (!content) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink">
        <p className="font-display text-lg font-bold text-gold">Could not load content.</p>
      </main>
    );
  }

  const whyCount = Math.max(content.content.ar.why.items.length, content.content.en.why.items.length);

  return (
    <div className="flex min-h-screen flex-col bg-ink">
      {/* Header */}
      <header className="border-b-2 border-gold bg-coal text-cream">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <LotusMark className="h-11 w-11" />
            <div>
              <p className="font-display text-xl font-bold leading-none text-gold">Lamsat Massage</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-sand/70">
                Admin panel
              </p>
            </div>
          </div>
          <div className="ml-auto flex gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="rounded-sm border border-gold/60 px-4 py-2 text-sm font-bold text-cream transition hover:border-gold hover:text-gold"
            >
              View site ↗
            </a>
            <button
              type="button"
              onClick={logout}
              className="rounded-sm bg-gold px-4 py-2 font-display text-sm font-bold text-ink transition hover:brightness-110"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 lg:flex-row">
        {/* Sidebar navigation */}
        <aside className="lg:w-64 lg:shrink-0">
          <nav className="flex gap-2 overflow-x-auto pb-1 lg:sticky lg:top-5 lg:flex-col lg:overflow-visible lg:pb-0">
            {SECTIONS.map((s) => {
              const active = section === s.id;
              const count =
                s.id === 'services'
                  ? content.services.length
                  : s.id === 'packages'
                    ? content.packages.length
                    : null;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSection(s.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-sm border-s-4 px-4 py-3 text-left shadow-sm transition-colors ${
                    active
                      ? 'border-gold bg-bark text-white'
                      : 'border-transparent bg-coal text-sand/80 hover:text-cream'
                  }`}
                >
                  <span className="min-w-0">
                    <span className={`block truncate font-display text-sm font-bold ${active ? 'text-gold' : 'text-cream'}`}>
                      {s.label}
                    </span>
                    <span className={`block truncate text-xs ${active ? 'text-sand/70' : 'text-sand/50'}`}>
                      {s.hint}
                    </span>
                  </span>
                  {count !== null && (
                    <span className={`ml-auto rounded-sm px-2 py-0.5 text-xs font-bold ${active ? 'bg-gold text-ink' : 'bg-bark text-gold'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* GitHub connection status */}
          <div className="mt-4 hidden rounded-sm border-t-4 border-gold bg-bark p-4 shadow-sm lg:block">
            <h3 className="font-display text-sm font-bold text-gold">Publishing</h3>
            <p className="mt-1 text-xs leading-relaxed text-sand/80">
              Changes save to GitHub and go live when Vercel redeploys (usually under a minute).
            </p>
            <p className="mt-2 text-xs font-bold">
              {status &&
                (status.hasToken ? (
                  <span className="text-gold">
                    GitHub connected ({status.owner}/{status.repo} · {status.branch}).
                  </span>
                ) : (
                  <span className="text-red-400">
                    GitHub token NOT set — saving is disabled until GITHUB_TOKEN is added in
                    Vercel.
                  </span>
                ))}
            </p>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {!status?.hasToken && (
            <p className="rounded-sm border-s-4 border-gold bg-amber-950/60 px-4 py-3 text-sm font-bold text-amber-200 shadow-sm">
              Saving is off: add a fine-grained GitHub personal access token (contents: read &amp;
              write, this repository only) as GITHUB_TOKEN in Vercel → Settings → Environment
              Variables, then redeploy. Until then you can edit here, but nothing will be saved.
            </p>
          )}

          {saveMsg && (
            <p
              className={`mt-3 rounded-sm border-s-4 px-4 py-3 text-sm font-bold shadow-sm ${
                saveMsg.ok
                  ? 'border-gold bg-gold/15 text-gold-light'
                  : 'border-red-500 bg-red-900/40 text-red-300'
              }`}
            >
              {saveMsg.text}
            </p>
          )}

          {section === 'services' && (
            <section>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-gold">Services</h2>
                  <p className="mt-0.5 text-sm text-sand/80">
                    {content.services.length} services · names &amp; descriptions in Arabic and
                    English.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addService}
                  className="ml-auto rounded-sm bg-gold px-4 py-2.5 font-display text-sm font-bold text-ink shadow-sm transition hover:brightness-110"
                >
                  + Add service
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {content.services.map((svc) => {
                  const open = openServiceId === svc.id;
                  return (
                    <article
                      key={svc.id}
                      className={`overflow-hidden rounded-sm border bg-bark shadow-sm transition-colors ${
                        open ? 'border-t-4 border-t-gold border-gold/40' : 'border-gold/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenServiceId(open ? null : svc.id)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-base font-bold text-cream">
                            {svc.name.ar} / {svc.name.en || '—'}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-sand/60">
                            {svc.id} · {ICON_LABELS[svc.icon]}
                          </span>
                        </span>
                        <span className="shrink-0 text-sm font-bold text-gold">
                          {open ? '▲ Close' : '▼ Edit'}
                        </span>
                      </button>

                      {open && (
                        <div className="border-t border-gold/20 px-4 py-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <ArEnInput
                              label="Name"
                              valueAr={svc.name.ar}
                              valueEn={svc.name.en}
                              onAr={(v) => patchService(svc.id, { name: { ...svc.name, ar: v } })}
                              onEn={(v) => patchService(svc.id, { name: { ...svc.name, en: v } })}
                            />
                            <label className={labelCls}>
                              Icon
                              <select
                                className={inputCls}
                                value={svc.icon}
                                onChange={(e) =>
                                  patchService(svc.id, { icon: e.target.value as Service['icon'] })
                                }
                              >
                                {SERVICE_ICONS.map((ic) => (
                                  <option key={ic} value={ic}>
                                    {ICON_LABELS[ic]}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <div className="sm:col-span-2">
                              <ArEnArea
                                label="Description"
                                valueAr={svc.desc.ar}
                                valueEn={svc.desc.en}
                                onAr={(v) => patchService(svc.id, { desc: { ...svc.desc, ar: v } })}
                                onEn={(v) => patchService(svc.id, { desc: { ...svc.desc, en: v } })}
                              />
                            </div>
                            <div className="sm:col-span-2">
                              <ArEnInput
                                label="Price note (optional — leave empty to hide)"
                                valueAr={svc.priceNote?.ar ?? ''}
                                valueEn={svc.priceNote?.en ?? ''}
                                onAr={(v) =>
                                  patchService(svc.id, {
                                    priceNote: { ar: v, en: svc.priceNote?.en ?? '' },
                                  })
                                }
                                onEn={(v) =>
                                  patchService(svc.id, {
                                    priceNote: { ar: svc.priceNote?.ar ?? '', en: v },
                                  })
                                }
                              />
                            </div>
                          </div>
                          <div className="mt-4 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setOpenServiceId(null)}
                              className="rounded-sm border border-gold/40 bg-coal px-4 py-2 text-sm font-bold text-cream"
                            >
                              Done
                            </button>
                            <button
                              type="button"
                              onClick={() => removeService(svc.id)}
                              className="rounded-sm bg-red-900/50 px-4 py-2 text-sm font-bold text-red-300 hover:bg-red-900/70"
                            >
                              Remove service
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {section === 'packages' && (
            <section>
              <div className="flex flex-wrap items-end gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-gold">Packages &amp; Prices</h2>
                  <p className="mt-0.5 text-sm text-sand/80">
                    {content.packages.length} packages · leave the price empty for “price on
                    enquiry”.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={addPackage}
                  className="ml-auto rounded-sm bg-gold px-4 py-2.5 font-display text-sm font-bold text-ink shadow-sm transition hover:brightness-110"
                >
                  + Add package
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {content.packages.map((pkg) => {
                  const open = openPackageId === pkg.id;
                  return (
                    <article
                      key={pkg.id}
                      className={`overflow-hidden rounded-sm border bg-bark shadow-sm transition-colors ${
                        open ? 'border-t-4 border-t-gold border-gold/40' : 'border-gold/25'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenPackageId(open ? null : pkg.id)}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-display text-base font-bold text-cream">
                            {pkg.name.ar} / {pkg.name.en || '—'}
                          </span>
                          <span className="mt-0.5 block text-xs font-bold text-sand/60">
                            {pkg.id}
                            {pkg.featured ? ' · ★ Featured' : ''}
                          </span>
                        </span>
                        <span className="shrink-0 rounded-sm bg-gold/15 px-2.5 py-1 font-display text-sm font-bold text-gold">
                          {pkg.price === null ? 'Enquiry' : `${pkg.price} SAR`}
                        </span>
                        <span className="shrink-0 text-sm font-bold text-gold">
                          {open ? '▲ Close' : '▼ Edit'}
                        </span>
                      </button>

                      {open && (
                        <div className="border-t border-gold/20 px-4 py-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <ArEnInput
                              label="Name"
                              valueAr={pkg.name.ar}
                              valueEn={pkg.name.en}
                              onAr={(v) => patchPackage(pkg.id, { name: { ...pkg.name, ar: v } })}
                              onEn={(v) => patchPackage(pkg.id, { name: { ...pkg.name, en: v } })}
                            />
                            <ArEnInput
                              label="Duration"
                              valueAr={pkg.duration.ar}
                              valueEn={pkg.duration.en}
                              onAr={(v) => patchPackage(pkg.id, { duration: { ...pkg.duration, ar: v } })}
                              onEn={(v) => patchPackage(pkg.id, { duration: { ...pkg.duration, en: v } })}
                            />
                            <div className="sm:col-span-2">
                              <ArEnArea
                                label="Description"
                                valueAr={pkg.desc.ar}
                                valueEn={pkg.desc.en}
                                onAr={(v) => patchPackage(pkg.id, { desc: { ...pkg.desc, ar: v } })}
                                onEn={(v) => patchPackage(pkg.id, { desc: { ...pkg.desc, en: v } })}
                              />
                            </div>
                            <label className={labelCls}>
                              Price (SAR) — empty = price on enquiry
                              <input
                                type="number"
                                min={0}
                                step={1}
                                className={inputCls}
                                value={pkg.price === null ? '' : pkg.price}
                                placeholder="Leave empty for enquiry"
                                onChange={(e) => {
                                  const raw = e.target.value;
                                  patchPackage(pkg.id, {
                                    price: raw === '' ? null : Math.max(0, Number(raw) || 0),
                                  });
                                }}
                              />
                            </label>
                            <label className="flex items-end gap-2 pb-1 text-sm font-bold text-cream">
                              <input
                                type="checkbox"
                                checked={pkg.featured === true}
                                onChange={(e) =>
                                  patchPackage(pkg.id, { featured: e.target.checked || undefined })
                                }
                                className="h-5 w-5 accent-[#d4af37]"
                              />
                              Featured (Most Popular)
                            </label>
                          </div>
                          <div className="mt-4 flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setOpenPackageId(null)}
                              className="rounded-sm border border-gold/40 bg-coal px-4 py-2 text-sm font-bold text-cream"
                            >
                              Done
                            </button>
                            <button
                              type="button"
                              onClick={() => removePackage(pkg.id)}
                              className="rounded-sm bg-red-900/50 px-4 py-2 text-sm font-bold text-red-300 hover:bg-red-900/70"
                            >
                              Remove package
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {section === 'site' && (
            <section>
              <h2 className="font-display text-2xl font-bold text-gold">Site Settings</h2>
              <p className="mt-0.5 text-sm text-sand/80">
                Phone, WhatsApp, address and photos shown across the site.
              </p>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Name</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className={labelCls}>
                    Full name (Arabic)
                    <input className={inputCls} dir="rtl" value={content.site.nameAr} onChange={(e) => patchSite({ nameAr: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    Full name (English)
                    <input className={inputCls} value={content.site.nameEn} onChange={(e) => patchSite({ nameEn: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    Short name (Arabic)
                    <input className={inputCls} dir="rtl" value={content.site.shortAr} onChange={(e) => patchSite({ shortAr: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    Short name (English)
                    <input className={inputCls} value={content.site.shortEn} onChange={(e) => patchSite({ shortEn: e.target.value })} />
                  </label>
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Contact</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className={labelCls}>
                    Phone display (shown on the site)
                    <input className={inputCls} dir="ltr" value={content.site.phoneDisplay} onChange={(e) => patchSite({ phoneDisplay: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    Phone international (tel: link, with +)
                    <input className={inputCls} dir="ltr" value={content.site.phoneIntl} onChange={(e) => patchSite({ phoneIntl: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    WhatsApp number (digits only, country code, no +)
                    <input className={inputCls} dir="ltr" value={content.site.waNumber} onChange={(e) => patchSite({ waNumber: e.target.value.replace(/[^0-9]/g, '') })} />
                  </label>
                  <label className={labelCls}>
                    Google Maps link
                    <input className={inputCls} dir="ltr" value={content.site.mapsUrl} onChange={(e) => patchSite({ mapsUrl: e.target.value })} />
                  </label>
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Photos</h3>
                <p className="mt-1 text-sm text-sand/80">
                  Full image URLs (Unsplash or your own hosted photo).
                </p>
                <div className="mt-3 grid grid-cols-1 gap-4">
                  <label className={labelCls}>
                    Hero photo URL
                    <input className={inputCls} dir="ltr" value={content.site.heroImage} onChange={(e) => patchSite({ heroImage: e.target.value })} />
                  </label>
                  <label className={labelCls}>
                    Spa photo URL (Why Us section)
                    <input className={inputCls} dir="ltr" value={content.site.spaImage} onChange={(e) => patchSite({ spaImage: e.target.value })} />
                  </label>
                </div>
              </div>
            </section>
          )}

          {section === 'text' && (
            <section>
              <h2 className="font-display text-2xl font-bold text-gold">Text (Arabic + English)</h2>
              <p className="mt-0.5 text-sm text-sand/80">
                Every headline and paragraph on the site, in both languages.
              </p>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Hero</h3>
                <div className="mt-3 grid grid-cols-1 gap-4">
                  <ArEnInput label="Eyebrow" valueAr={content.content.ar.hero.eyebrow} valueEn={content.content.en.hero.eyebrow} onAr={(v) => patchText('ar', 'hero', 'eyebrow', v)} onEn={(v) => patchText('en', 'hero', 'eyebrow', v)} />
                  <ArEnInput label="Title" valueAr={content.content.ar.hero.title} valueEn={content.content.en.hero.title} onAr={(v) => patchText('ar', 'hero', 'title', v)} onEn={(v) => patchText('en', 'hero', 'title', v)} />
                  <ArEnArea label="Subtitle" valueAr={content.content.ar.hero.subtitle} valueEn={content.content.en.hero.subtitle} onAr={(v) => patchText('ar', 'hero', 'subtitle', v)} onEn={(v) => patchText('en', 'hero', 'subtitle', v)} />
                  <ArEnInput label="Book button" valueAr={content.content.ar.hero.ctaBook} valueEn={content.content.en.hero.ctaBook} onAr={(v) => patchText('ar', 'hero', 'ctaBook', v)} onEn={(v) => patchText('en', 'hero', 'ctaBook', v)} />
                  <ArEnInput label="Call button" valueAr={content.content.ar.hero.ctaCall} valueEn={content.content.en.hero.ctaCall} onAr={(v) => patchText('ar', 'hero', 'ctaCall', v)} onEn={(v) => patchText('en', 'hero', 'ctaCall', v)} />
                  <ArEnInput label="“From” price label" valueAr={content.content.ar.hero.priceFrom} valueEn={content.content.en.hero.priceFrom} onAr={(v) => patchText('ar', 'hero', 'priceFrom', v)} onEn={(v) => patchText('en', 'hero', 'priceFrom', v)} />
                  <div>
                    <span className={labelCls}>Badges under the hero (comma separated)</span>
                    <input className={inputCls} dir="rtl" value={content.content.ar.hero.badges.join(', ')} onChange={(e) => patchBadges('ar', e.target.value)} />
                    <input className={`${inputCls} mt-2`} dir="ltr" value={content.content.en.hero.badges.join(', ')} onChange={(e) => patchBadges('en', e.target.value)} />
                  </div>
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Top bar &amp; navigation</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ArEnInput label="Opening hours (top bar)" valueAr={content.content.ar.topbar.hours} valueEn={content.content.en.topbar.hours} onAr={(v) => patchText('ar', 'topbar', 'hours', v)} onEn={(v) => patchText('en', 'topbar', 'hours', v)} />
                  <ArEnInput label="Payment (top bar)" valueAr={content.content.ar.topbar.payment} valueEn={content.content.en.topbar.payment} onAr={(v) => patchText('ar', 'topbar', 'payment', v)} onEn={(v) => patchText('en', 'topbar', 'payment', v)} />
                  <ArEnInput label="Nav — Services" valueAr={content.content.ar.nav.services} valueEn={content.content.en.nav.services} onAr={(v) => patchText('ar', 'nav', 'services', v)} onEn={(v) => patchText('en', 'nav', 'services', v)} />
                  <ArEnInput label="Nav — Prices" valueAr={content.content.ar.nav.prices} valueEn={content.content.en.nav.prices} onAr={(v) => patchText('ar', 'nav', 'prices', v)} onEn={(v) => patchText('en', 'nav', 'prices', v)} />
                  <ArEnInput label="Nav — Why us" valueAr={content.content.ar.nav.why} valueEn={content.content.en.nav.why} onAr={(v) => patchText('ar', 'nav', 'why', v)} onEn={(v) => patchText('en', 'nav', 'why', v)} />
                  <ArEnInput label="Nav — Location" valueAr={content.content.ar.nav.location} valueEn={content.content.en.nav.location} onAr={(v) => patchText('ar', 'nav', 'location', v)} onEn={(v) => patchText('en', 'nav', 'location', v)} />
                  <ArEnInput label="Nav — Contact" valueAr={content.content.ar.nav.contact} valueEn={content.content.en.nav.contact} onAr={(v) => patchText('ar', 'nav', 'contact', v)} onEn={(v) => patchText('en', 'nav', 'contact', v)} />
                  <ArEnInput label="Nav — Book button" valueAr={content.content.ar.nav.book} valueEn={content.content.en.nav.book} onAr={(v) => patchText('ar', 'nav', 'book', v)} onEn={(v) => patchText('en', 'nav', 'book', v)} />
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Sections</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ArEnInput label="Services — title" valueAr={content.content.ar.services.title} valueEn={content.content.en.services.title} onAr={(v) => patchText('ar', 'services', 'title', v)} onEn={(v) => patchText('en', 'services', 'title', v)} />
                  <ArEnInput label="Services — book link" valueAr={content.content.ar.services.bookService} valueEn={content.content.en.services.bookService} onAr={(v) => patchText('ar', 'services', 'bookService', v)} onEn={(v) => patchText('en', 'services', 'bookService', v)} />
                  <ArEnInput label="Prices — title" valueAr={content.content.ar.pricing.title} valueEn={content.content.en.pricing.title} onAr={(v) => patchText('ar', 'pricing', 'title', v)} onEn={(v) => patchText('en', 'pricing', 'title', v)} />
                  <ArEnInput label="Prices — book button" valueAr={content.content.ar.pricing.book} valueEn={content.content.en.pricing.book} onAr={(v) => patchText('ar', 'pricing', 'book', v)} onEn={(v) => patchText('en', 'pricing', 'book', v)} />
                  <ArEnInput label="Prices — “Most Popular” badge" valueAr={content.content.ar.pricing.popular} valueEn={content.content.en.pricing.popular} onAr={(v) => patchText('ar', 'pricing', 'popular', v)} onEn={(v) => patchText('en', 'pricing', 'popular', v)} />
                  <ArEnInput label="Prices — “price on enquiry”" valueAr={content.content.ar.pricing.enquiry} valueEn={content.content.en.pricing.enquiry} onAr={(v) => patchText('ar', 'pricing', 'enquiry', v)} onEn={(v) => patchText('en', 'pricing', 'enquiry', v)} />
                  <ArEnInput label="Prices — currency" valueAr={content.content.ar.pricing.currency} valueEn={content.content.en.pricing.currency} onAr={(v) => patchText('ar', 'pricing', 'currency', v)} onEn={(v) => patchText('en', 'pricing', 'currency', v)} />
                  <ArEnInput label="Prices — per session" valueAr={content.content.ar.pricing.perSession} valueEn={content.content.en.pricing.perSession} onAr={(v) => patchText('ar', 'pricing', 'perSession', v)} onEn={(v) => patchText('en', 'pricing', 'perSession', v)} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4">
                  <ArEnArea label="Services — subtitle" valueAr={content.content.ar.services.subtitle} valueEn={content.content.en.services.subtitle} onAr={(v) => patchText('ar', 'services', 'subtitle', v)} onEn={(v) => patchText('en', 'services', 'subtitle', v)} />
                  <ArEnArea label="Prices — subtitle" valueAr={content.content.ar.pricing.subtitle} valueEn={content.content.en.pricing.subtitle} onAr={(v) => patchText('ar', 'pricing', 'subtitle', v)} onEn={(v) => patchText('en', 'pricing', 'subtitle', v)} />
                  <ArEnArea label="Prices — note under the packages" valueAr={content.content.ar.pricing.note} valueEn={content.content.en.pricing.note} onAr={(v) => patchText('ar', 'pricing', 'note', v)} onEn={(v) => patchText('en', 'pricing', 'note', v)} />
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Why choose us</h3>
                <div className="mt-3 grid grid-cols-1 gap-4">
                  <ArEnInput label="Title" valueAr={content.content.ar.why.title} valueEn={content.content.en.why.title} onAr={(v) => patchText('ar', 'why', 'title', v)} onEn={(v) => patchText('en', 'why', 'title', v)} />
                  <ArEnArea label="Subtitle" valueAr={content.content.ar.why.subtitle} valueEn={content.content.en.why.subtitle} onAr={(v) => patchText('ar', 'why', 'subtitle', v)} onEn={(v) => patchText('en', 'why', 'subtitle', v)} />
                </div>
                <div className="mt-4 space-y-4">
                  {Array.from({ length: whyCount }).map((_, i) => (
                    <div key={i} className="rounded-sm border border-gold/20 bg-coal p-3">
                      <p className="text-xs font-bold text-gold">Reason {i + 1}</p>
                      <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <span className={labelCls}>Title (العربية)</span>
                          <input
                            className={inputCls}
                            dir="rtl"
                            value={content.content.ar.why.items[i]?.title ?? ''}
                            onChange={(e) => patchWhyItem('ar', i, 'title', e.target.value)}
                          />
                          <textarea
                            rows={2}
                            className={`${inputCls} mt-2`}
                            dir="rtl"
                            placeholder="الوصف"
                            value={content.content.ar.why.items[i]?.desc ?? ''}
                            onChange={(e) => patchWhyItem('ar', i, 'desc', e.target.value)}
                          />
                        </div>
                        <div>
                          <span className={labelCls}>Title (English)</span>
                          <input
                            className={inputCls}
                            dir="ltr"
                            value={content.content.en.why.items[i]?.title ?? ''}
                            onChange={(e) => patchWhyItem('en', i, 'title', e.target.value)}
                          />
                          <textarea
                            rows={2}
                            className={`${inputCls} mt-2`}
                            dir="ltr"
                            placeholder="Description"
                            value={content.content.en.why.items[i]?.desc ?? ''}
                            onChange={(e) => patchWhyItem('en', i, 'desc', e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Location &amp; contact</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ArEnInput label="Location — title" valueAr={content.content.ar.location.title} valueEn={content.content.en.location.title} onAr={(v) => patchText('ar', 'location', 'title', v)} onEn={(v) => patchText('en', 'location', 'title', v)} />
                  <ArEnInput label="Address label" valueAr={content.content.ar.location.addressLabel} valueEn={content.content.en.location.addressLabel} onAr={(v) => patchText('ar', 'location', 'addressLabel', v)} onEn={(v) => patchText('en', 'location', 'addressLabel', v)} />
                  <ArEnInput label="Hours label" valueAr={content.content.ar.location.hoursLabel} valueEn={content.content.en.location.hoursLabel} onAr={(v) => patchText('ar', 'location', 'hoursLabel', v)} onEn={(v) => patchText('en', 'location', 'hoursLabel', v)} />
                  <ArEnInput label="Hours" valueAr={content.content.ar.location.hours} valueEn={content.content.en.location.hours} onAr={(v) => patchText('ar', 'location', 'hours', v)} onEn={(v) => patchText('en', 'location', 'hours', v)} />
                  <ArEnInput label="Phone label" valueAr={content.content.ar.location.phoneLabel} valueEn={content.content.en.location.phoneLabel} onAr={(v) => patchText('ar', 'location', 'phoneLabel', v)} onEn={(v) => patchText('en', 'location', 'phoneLabel', v)} />
                  <ArEnInput label="Maps button" valueAr={content.content.ar.location.mapsButton} valueEn={content.content.en.location.mapsButton} onAr={(v) => patchText('ar', 'location', 'mapsButton', v)} onEn={(v) => patchText('en', 'location', 'mapsButton', v)} />
                  <ArEnInput label="Payment label" valueAr={content.content.ar.location.paymentLabel} valueEn={content.content.en.location.paymentLabel} onAr={(v) => patchText('ar', 'location', 'paymentLabel', v)} onEn={(v) => patchText('en', 'location', 'paymentLabel', v)} />
                  <ArEnInput label="Payment methods" valueAr={content.content.ar.location.payment} valueEn={content.content.en.location.payment} onAr={(v) => patchText('ar', 'location', 'payment', v)} onEn={(v) => patchText('en', 'location', 'payment', v)} />
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4">
                  <ArEnArea label="Address" valueAr={content.content.ar.location.address} valueEn={content.content.en.location.address} onAr={(v) => patchText('ar', 'location', 'address', v)} onEn={(v) => patchText('en', 'location', 'address', v)} />
                  <ArEnArea label="City line" valueAr={content.content.ar.location.city} valueEn={content.content.en.location.city} onAr={(v) => patchText('ar', 'location', 'city', v)} onEn={(v) => patchText('en', 'location', 'city', v)} />
                </div>
              </div>

              <div className={`${cardCls} mt-4`}>
                <h3 className={cardTitleCls}>Booking &amp; footer</h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <ArEnInput label="Booking — title" valueAr={content.content.ar.contact.title} valueEn={content.content.en.contact.title} onAr={(v) => patchText('ar', 'contact', 'title', v)} onEn={(v) => patchText('en', 'contact', 'title', v)} />
                  <ArEnInput label="Booking — WhatsApp button" valueAr={content.content.ar.contact.waButton} valueEn={content.content.en.contact.waButton} onAr={(v) => patchText('ar', 'contact', 'waButton', v)} onEn={(v) => patchText('en', 'contact', 'waButton', v)} />
                  <ArEnInput label="Booking — call button" valueAr={content.content.ar.contact.callButton} valueEn={content.content.en.contact.callButton} onAr={(v) => patchText('ar', 'contact', 'callButton', v)} onEn={(v) => patchText('en', 'contact', 'callButton', v)} />
                  <ArEnInput label="Footer — tagline" valueAr={content.content.ar.footer.tagline} valueEn={content.content.en.footer.tagline} onAr={(v) => patchText('ar', 'footer', 'tagline', v)} onEn={(v) => patchText('en', 'footer', 'tagline', v)} />
                  <ArEnInput label="Footer — quick links" valueAr={content.content.ar.footer.quickLinks} valueEn={content.content.en.footer.quickLinks} onAr={(v) => patchText('ar', 'footer', 'quickLinks', v)} onEn={(v) => patchText('en', 'footer', 'quickLinks', v)} />
                  <ArEnInput label="Footer — contact title" valueAr={content.content.ar.footer.contactTitle} valueEn={content.content.en.footer.contactTitle} onAr={(v) => patchText('ar', 'footer', 'contactTitle', v)} onEn={(v) => patchText('en', 'footer', 'contactTitle', v)} />
                  <ArEnInput label="Footer — rights" valueAr={content.content.ar.footer.rights} valueEn={content.content.en.footer.rights} onAr={(v) => patchText('ar', 'footer', 'rights', v)} onEn={(v) => patchText('en', 'footer', 'rights', v)} />
                </div>
                <div className="mt-4">
                  <ArEnArea label="Booking — subtitle" valueAr={content.content.ar.contact.subtitle} valueEn={content.content.en.contact.subtitle} onAr={(v) => patchText('ar', 'contact', 'subtitle', v)} onEn={(v) => patchText('en', 'contact', 'subtitle', v)} />
                </div>
              </div>
            </section>
          )}

          <p className="mt-6 text-center text-xs text-sand/60">
            Edits are saved to GitHub only when you press “Save to GitHub”. The live site updates
            after Vercel redeploys (usually under a minute). Raw file: public/content.json in the
            repo. Admin password and GitHub token live in Vercel environment variables — never in
            this panel.
          </p>
        </div>
      </div>

      {/* Sticky save bar */}
      <div className="sticky bottom-0 border-t-2 border-gold bg-coal/95 shadow-[0_-4px_16px_rgba(0,0,0,0.5)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <p className="text-sm font-bold">
            {dirty ? (
              <span className="text-amber-400">● Unsaved changes</span>
            ) : (
              <span className="text-gold">✓ All changes saved</span>
            )}
          </p>
          <button
            type="button"
            onClick={save}
            disabled={saving || !status?.hasToken}
            className="ml-auto rounded-sm bg-gold px-6 py-2.5 font-display text-sm font-bold text-ink shadow disabled:cursor-not-allowed disabled:opacity-50 hover:brightness-110"
          >
            {saving ? 'Saving…' : 'Save to GitHub'}
          </button>
        </div>
      </div>
    </div>
  );
}
