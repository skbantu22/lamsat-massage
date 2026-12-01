// Lamsat Somuah Al Rafahia Massage — single source of truth for all site text.
// Prices are FIXED (client spec 2026-12-01). Edit values here and the whole site updates.
// Language: 'ar' (default, RTL) | 'en' (LTR).

export type Lang = 'ar' | 'en';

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

export const waLink = (lang: Lang) =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً، أريد حجز موعد في مركز لمسة شموع الرفاهية للمساج'
      : 'Hello, I would like to book an appointment at Lamsat Massage Center',
  )}`;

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
