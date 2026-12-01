/* Content model for Lamsat Somuah Al Rafahia Massage.
 * public/content.json is the single source of truth. The public site fetches
 * it at runtime (cache: no-store) and deep-merges over DEFAULT_CONTENT, so
 * the site never breaks if the file is missing or malformed. The admin panel
 * edits the same file and commits it to GitHub (see /api/admin/save). */

export type Lang = 'ar' | 'en';

export interface SiteInfo {
  nameAr: string;
  nameEn: string;
  shortAr: string;
  shortEn: string;
  phoneDisplay: string;
  phoneIntl: string;
  waNumber: string;
  mapsUrl: string;
  heroImage: string;
  spaImage: string;
}

export interface Service {
  id: string;
  icon: 'oil' | 'lotion' | 'bath' | 'nails' | 'relax' | 'thai';
  name: { ar: string; en: string };
  desc: { ar: string; en: string };
  priceNote?: { ar: string; en: string };
}

export interface Package {
  id: string;
  name: { ar: string; en: string };
  duration: { ar: string; en: string };
  desc: { ar: string; en: string };
  price: number | null; // null = price on enquiry
  featured?: boolean;
}

export interface WhyItem {
  title: string;
  desc: string;
}

export interface LangContent {
  dir: 'rtl' | 'ltr';
  nav: {
    services: string;
    prices: string;
    why: string;
    location: string;
    contact: string;
    book: string;
  };
  topbar: { hours: string; payment: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaBook: string;
    ctaCall: string;
    priceFrom: string;
    currency: string;
    badges: string[];
  };
  services: { title: string; subtitle: string; bookService: string };
  pricing: {
    title: string;
    subtitle: string;
    currency: string;
    perSession: string;
    popular: string;
    book: string;
    enquiry: string;
    note: string;
  };
  why: { title: string; subtitle: string; items: WhyItem[] };
  location: {
    title: string;
    addressLabel: string;
    address: string;
    city: string;
    hoursLabel: string;
    hours: string;
    phoneLabel: string;
    mapsButton: string;
    paymentLabel: string;
    payment: string;
  };
  contact: { title: string; subtitle: string; waButton: string; callButton: string };
  footer: { tagline: string; quickLinks: string; contactTitle: string; rights: string };
}

export interface SiteContent {
  version: number;
  updatedAt: string;
  site: SiteInfo;
  services: Service[];
  packages: Package[];
  content: { ar: LangContent; en: LangContent };
}

export const SERVICE_ICONS: Service['icon'][] = ['oil', 'lotion', 'bath', 'nails', 'relax', 'thai'];

/* ---- Default data (the original hardcoded content, kept verbatim) ---- */

export const site = {
  nameAr: 'مركز لمسة شموع الرفاهية للمساج',
  nameEn: 'Lamsat Somuah Al Rafahia Massage',
  shortAr: 'لمسة شموع الرفاهية',
  shortEn: 'Lamsat Massage',
  phoneDisplay: '0545266935',
  phoneIntl: '+966545266935',
  waNumber: '966545266935',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Lamsat+Somuah+Al+Rafahia+Massage+Al+Safa+Jeddah',
  heroImage:
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=1600&auto=format&fit=crop',
  spaImage:
    'https://images.unsplash.com/photo-1600334129128-685c5582fd35?q=80&w=1200&auto=format&fit=crop',
} as const;

export const services: Service[] = [
  {
    id: 'oil',
    icon: 'oil',
    name: { ar: 'مساج بالزيت', en: 'Oil Massage' },
    desc: {
      ar: 'مساج استرخائي بالزيوت الطبيعية لتخفيف التوتر وتنشيط الدورة الدموية.',
      en: 'Relaxing massage with natural oils to ease tension and boost circulation.',
    },
  },
  {
    id: 'lotion',
    icon: 'lotion',
    name: { ar: 'مساج باللوشن', en: 'Lotion Massage' },
    desc: {
      ar: 'مساج ناعم باللوشن المرطب لبشرة ناعمة وشعور بالانتعاش.',
      en: 'Gentle massage with moisturising lotion for soft skin and a fresh feeling.',
    },
  },
  {
    id: 'bath',
    icon: 'bath',
    name: { ar: 'الحمام المغربي', en: 'Moroccan Bath' },
    desc: {
      ar: 'تجربة الحمام المغربي التقليدية لتنظيف عميق للبشرة وتجديدها.',
      en: 'Traditional Moroccan bath ritual for deep skin cleansing and renewal.',
    },
  },
  {
    id: 'nails',
    icon: 'nails',
    name: { ar: 'باديكير ومانيكير', en: 'Pedicure & Manicure' },
    desc: {
      ar: 'عناية متكاملة باليدين والقدمين والأظافر بأيدي مختصين.',
      en: 'Complete hand, foot and nail care by experienced specialists.',
    },
    priceNote: { ar: 'السعر عند الاستفسار', en: 'Price on enquiry' },
  },
  {
    id: 'relax',
    icon: 'relax',
    name: { ar: 'مساج استرخائي', en: 'Relax Massage' },
    desc: {
      ar: 'جلسة استرخاء عميق تخلّصك من إرهاق اليوم وتعيد لك طاقتك.',
      en: 'A deep-relaxation session that melts the day away and restores your energy.',
    },
  },
  {
    id: 'thai',
    icon: 'thai',
    name: { ar: 'مساج تايلندي', en: 'Thai Massage' },
    desc: {
      ar: 'مساج تايلندي تقليدي بالضغط والتمدد لتحسين المرونة والراحة.',
      en: 'Traditional Thai massage with pressure and stretching for flexibility and relief.',
    },
  },
];

export const packages: Package[] = [
  {
    id: 'm45',
    name: { ar: 'مساج 45 دقيقة', en: '45-Minute Massage' },
    duration: { ar: '45 دقيقة', en: '45 minutes' },
    desc: {
      ar: 'جلسة مساج كاملة — زيت أو لوشن أو استرخائي أو تايلندي.',
      en: 'A full massage session — oil, lotion, relax or Thai.',
    },
    price: 99,
  },
  {
    id: 'm60',
    name: { ar: 'مساج 60 دقيقة', en: '60-Minute Massage' },
    duration: { ar: '60 دقيقة', en: '60 minutes' },
    desc: {
      ar: 'ساعة كاملة من الاسترخاء العميق لجسمك بالكامل.',
      en: 'A full hour of deep relaxation for your whole body.',
    },
    price: 120,
  },
  {
    id: 'bath',
    name: { ar: 'الحمام المغربي', en: 'Moroccan Bath' },
    duration: { ar: 'جلسة واحدة', en: 'One session' },
    desc: {
      ar: 'حمام مغربي تقليدي مع تنظيف وتقشير للبشرة.',
      en: 'Traditional Moroccan bath with skin cleansing and exfoliation.',
    },
    price: 100,
  },
  {
    id: 'combo',
    name: { ar: 'باقة المساج + الحمام المغربي', en: 'Massage + Moroccan Bath Combo' },
    duration: { ar: '45 دقيقة مساج + حمام مغربي', en: '45-min massage + Moroccan bath' },
    desc: {
      ar: 'أفضل تجربة لدينا: مساج 45 دقيقة مع الحمام المغربي في باقة واحدة.',
      en: 'Our best experience: a 45-minute massage plus Moroccan bath in one package.',
    },
    price: 220,
    featured: true,
  },
];

export const content = {
  ar: {
    dir: 'rtl' as const,
    nav: {
      services: 'خدماتنا',
      prices: 'الأسعار',
      why: 'لماذا نحن',
      location: 'الموقع',
      contact: 'تواصل معنا',
      book: 'احجز الآن',
    },
    topbar: {
      hours: 'مفتوح 24 ساعة',
      payment: 'الدفع: نقداً أو مدى',
    },
    hero: {
      eyebrow: 'مركز مساج فاخر في جدة',
      title: 'لمسة من الرفاهية والاسترخاء',
      subtitle:
        'استرخِ على مدار الساعة في حي الصفا بجدة — مساج احترافي وحمام مغربي وعناية متكاملة في أجواء هادئة وفاخرة.',
      ctaBook: 'احجز عبر واتساب',
      ctaCall: 'اتصل الآن',
      priceFrom: 'مساج 45 دقيقة يبدأ من',
      currency: 'ريال',
      badges: ['مفتوح 24 ساعة', 'معالجون محترفون', 'الدفع نقداً أو مدى'],
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'اختر ما يناسبك من باقة خدماتنا الفاخرة — كل جلسة بعناية واحترافية.',
      bookService: 'احجز هذه الخدمة',
    },
    pricing: {
      title: 'الأسعار والباقات',
      subtitle: 'أسعار ثابتة وواضحة — بدون مفاجآت. احجز باقتك المفضلة عبر واتساب.',
      currency: 'ريال',
      perSession: 'للجلسة',
      popular: 'الأكثر طلباً',
      book: 'احجز هذه الباقة',
      enquiry: 'السعر عند الاستفسار',
      note: 'جميع الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة.',
    },
    why: {
      title: 'لماذا تختارنا؟',
      subtitle: 'نهتم بأدق التفاصيل لتمنحك تجربة استرخاء لا تُنسى.',
      items: [
        {
          title: 'مفتوح 24 ساعة',
          desc: 'نخدمك في أي وقت — ليلاً أو نهاراً، متى ما احتجت للاسترخاء.',
        },
        {
          title: 'معالجون محترفون',
          desc: 'فريق مختص ذو خبرة في المساج والعناية بالجسم.',
        },
        {
          title: 'خصوصية تامة',
          desc: 'غرف خاصة وأجواء هادئة تضمن راحتك وخصوصيتك.',
        },
        {
          title: 'نظافة وتعقيم',
          desc: 'نلتزم بأعلى معايير النظافة والتعقيم في كل جلسة.',
        },
        {
          title: 'موقع مميز',
          desc: 'في حي الصفا، شارع أم القرى — سهل الوصول وقريب منك.',
        },
        {
          title: 'دفع مرن',
          desc: 'ادفع نقداً أو ببطاقة مدى — كما يناسبك.',
        },
      ],
    },
    location: {
      title: 'الموقع وأوقات العمل',
      addressLabel: 'العنوان',
      address: 'جدة – حي الصفا، شارع أم القرى، خلف مركز الهرم',
      city: 'مكة المكرمة، المملكة العربية السعودية',
      hoursLabel: 'أوقات العمل',
      hours: 'مفتوح 24 ساعة — كل يوم',
      phoneLabel: 'الهاتف / واتساب',
      mapsButton: 'افتح الموقع في خرائط جوجل',
      paymentLabel: 'طرق الدفع',
      payment: 'نقداً أو مدى',
    },
    contact: {
      title: 'احجز موعدك الآن',
      subtitle:
        'راسلنا على واتساب أو اتصل بنا — فريقنا جاهز لاستقبالك في أي وقت على مدار الساعة.',
      waButton: 'احجز عبر واتساب',
      callButton: 'اتصل بنا',
    },
    footer: {
      tagline: 'وجهتك الأولى للاسترخاء والرفاهية في جدة.',
      quickLinks: 'روابط سريعة',
      contactTitle: 'تواصل معنا',
      rights: 'جميع الحقوق محفوظة',
    },
  },
  en: {
    dir: 'ltr' as const,
    nav: {
      services: 'Services',
      prices: 'Prices',
      why: 'Why Us',
      location: 'Location',
      contact: 'Contact',
      book: 'Book Now',
    },
    topbar: {
      hours: 'Open 24 Hours',
      payment: 'Payment: Cash or Mada',
    },
    hero: {
      eyebrow: 'Luxury massage center in Jeddah',
      title: 'A Touch of Luxury & Relaxation',
      subtitle:
        'Relax around the clock in Al Safa, Jeddah — professional massage, Moroccan bath and complete care in a calm, luxurious atmosphere.',
      ctaBook: 'Book on WhatsApp',
      ctaCall: 'Call Now',
      priceFrom: '45-min massage from',
      currency: 'SAR',
      badges: ['Open 24 hours', 'Professional therapists', 'Cash or Mada'],
    },
    services: {
      title: 'Our Services',
      subtitle: 'Choose from our luxury services — every session delivered with care and professionalism.',
      bookService: 'Book this service',
    },
    pricing: {
      title: 'Prices & Packages',
      subtitle: 'Fixed, clear prices — no surprises. Book your favourite package on WhatsApp.',
      currency: 'SAR',
      perSession: 'per session',
      popular: 'Most Popular',
      book: 'Book this package',
      enquiry: 'Price on enquiry',
      note: 'All prices in Saudi Riyal, VAT included.',
    },
    why: {
      title: 'Why Choose Us?',
      subtitle: 'We care about every detail to give you an unforgettable relaxation experience.',
      items: [
        {
          title: 'Open 24 Hours',
          desc: 'We serve you any time — day or night, whenever you need to relax.',
        },
        {
          title: 'Professional Therapists',
          desc: 'An experienced team specialised in massage and body care.',
        },
        {
          title: 'Total Privacy',
          desc: 'Private rooms and a calm atmosphere for your comfort and privacy.',
        },
        {
          title: 'Clean & Hygienic',
          desc: 'We follow the highest hygiene and sterilisation standards in every session.',
        },
        {
          title: 'Great Location',
          desc: 'In Al Safa, Umm Al Qura Street — easy to reach and close to you.',
        },
        {
          title: 'Flexible Payment',
          desc: 'Pay by cash or Mada card — whichever suits you.',
        },
      ],
    },
    location: {
      title: 'Location & Hours',
      addressLabel: 'Address',
      address: 'Jeddah – Al Safa, Umm Al Qura Street, behind Al Haram Center',
      city: 'Makkah, Saudi Arabia',
      hoursLabel: 'Working Hours',
      hours: 'Open 24 hours — every day',
      phoneLabel: 'Phone / WhatsApp',
      mapsButton: 'Open in Google Maps',
      paymentLabel: 'Payment Methods',
      payment: 'Cash or Mada',
    },
    contact: {
      title: 'Book Your Appointment Now',
      subtitle:
        'Message us on WhatsApp or call us — our team is ready to welcome you any time, around the clock.',
      waButton: 'Book on WhatsApp',
      callButton: 'Call Us',
    },
    footer: {
      tagline: 'Your first destination for relaxation and luxury in Jeddah.',
      quickLinks: 'Quick Links',
      contactTitle: 'Contact Us',
      rights: 'All rights reserved',
    },
  },
} as const;

export type Content = (typeof content)['ar'];

/** The fallback content — the original hardcoded data, deep-cloned so the
 * `as const` readonly types do not leak into the mutable model. */
export const DEFAULT_CONTENT: SiteContent = JSON.parse(
  JSON.stringify({ version: 1, updatedAt: '', site, services, packages, content })
);

export function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function arEnText(v: unknown): { ar: string; en: string } | null {
  if (!isPlainObject(v)) return null;
  if (typeof v.ar !== 'string' || typeof v.en !== 'string') return null;
  return { ar: v.ar, en: v.en };
}

/** Deep-merge a partial content payload over the defaults. Arrays replace
 * (when valid); unknown keys are ignored so a bad file cannot break the site. */
export function mergeContent(partial: unknown): SiteContent {
  const base: SiteContent = JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  if (!isPlainObject(partial)) return base;
  if (typeof partial.version === 'number') base.version = partial.version;
  if (typeof partial.updatedAt === 'string') base.updatedAt = partial.updatedAt;

  if (isPlainObject(partial.site)) {
    for (const [k, v] of Object.entries(partial.site)) {
      if (k in base.site && typeof v === 'string' && v.trim() !== '') {
        (base.site as unknown as Record<string, string>)[k] = v;
      }
    }
  }

  if (Array.isArray(partial.services)) {
    const list = (partial.services as unknown[])
      .filter((s): s is Service => {
        if (!isPlainObject(s)) return false;
        return typeof s.id === 'string' && s.id !== '' && arEnText(s.name) !== null && arEnText(s.desc) !== null;
      })
      .map((s) => ({
        id: s.id as string,
        icon: SERVICE_ICONS.includes(s.icon as Service['icon'])
          ? (s.icon as Service['icon'])
          : 'oil',
        name: arEnText(s.name)!,
        desc: arEnText(s.desc)!,
        ...(arEnText(s.priceNote) ? { priceNote: arEnText(s.priceNote)! } : {}),
      }));
    if (list.length > 0) base.services = list;
  }

  if (Array.isArray(partial.packages)) {
    const list = (partial.packages as unknown[])
      .filter((p): p is Package => {
        if (!isPlainObject(p)) return false;
        return typeof p.id === 'string' && p.id !== '' && arEnText(p.name) !== null && arEnText(p.desc) !== null;
      })
      .map((p) => ({
        id: p.id as string,
        name: arEnText(p.name)!,
        duration: arEnText(p.duration) ?? { ar: '', en: '' },
        desc: arEnText(p.desc)!,
        price:
          typeof p.price === 'number' && p.price >= 0
            ? p.price
            : p.price === null
              ? null
              : 0,
        ...(p.featured === true ? { featured: true as const } : {}),
      }));
    if (list.length > 0) base.packages = list;
  }

  if (isPlainObject(partial.content)) {
    for (const langKey of ['ar', 'en'] as const) {
      const src = partial.content[langKey];
      if (!isPlainObject(src)) continue;
      const dst = base.content[langKey];
      const mergeStrings = (section: string, keys: string[]) => {
        const s = src[section];
        if (!isPlainObject(s)) return;
        for (const k of keys) {
          if (typeof s[k] === 'string' && (dst[section as keyof LangContent] as Record<string, unknown>)[k] !== undefined) {
            ((dst[section as keyof LangContent] as Record<string, unknown>)[k] as string) = s[k] as string;
          }
        }
      };
      mergeStrings('nav', ['services', 'prices', 'why', 'location', 'contact', 'book']);
      mergeStrings('topbar', ['hours', 'payment']);
      mergeStrings('hero', ['eyebrow', 'title', 'subtitle', 'ctaBook', 'ctaCall', 'priceFrom', 'currency']);
      mergeStrings('services', ['title', 'subtitle', 'bookService']);
      mergeStrings('pricing', ['title', 'subtitle', 'currency', 'perSession', 'popular', 'book', 'enquiry', 'note']);
      mergeStrings('why', ['title', 'subtitle']);
      mergeStrings('location', ['title', 'addressLabel', 'address', 'city', 'hoursLabel', 'hours', 'phoneLabel', 'mapsButton', 'paymentLabel', 'payment']);
      mergeStrings('contact', ['title', 'subtitle', 'waButton', 'callButton']);
      mergeStrings('footer', ['tagline', 'quickLinks', 'contactTitle', 'rights']);
      // Hero badges (string array) and why items (array of title/desc).
      const heroSrc = src.hero;
      if (isPlainObject(heroSrc) && Array.isArray(heroSrc.badges)) {
        const badges = heroSrc.badges.filter((b): b is string => typeof b === 'string');
        if (badges.length > 0) dst.hero.badges = badges;
      }
      const whySrc = src.why;
      if (isPlainObject(whySrc) && Array.isArray(whySrc.items)) {
        const items = (whySrc.items as unknown[])
          .filter(
            (it): it is WhyItem =>
              isPlainObject(it) && typeof it.title === 'string' && typeof it.desc === 'string'
          )
          .map((it) => ({ title: it.title, desc: it.desc }));
        if (items.length > 0) dst.why.items = items;
      }
    }
  }
  return base;
}

/** Client-side fetch of /content.json with graceful fallback to defaults. */
export async function fetchContent(): Promise<SiteContent> {
  try {
    const res = await fetch('/content.json', { cache: 'no-store' });
    if (!res.ok) return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
    const data: unknown = await res.json();
    return mergeContent(data);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
  }
}

export const waLink = (lang: Lang, waNumber: string) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً، أريد حجز موعد في مركز لمسة شموع الرفاهية للمساج'
      : 'Hello, I would like to book an appointment at Lamsat Massage Center'
  )}`;
