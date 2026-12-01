import type { Metadata } from 'next';
import { Amiri, Cairo, Playfair_Display } from 'next/font/google';
import './globals.css';

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'مركز لمسة شموع الرفاهية للمساج | Lamsat Massage — Jeddah',
  description:
    'مركز مساج فاخر في جدة، حي الصفا — مساج 45 دقيقة 99 ريال، حمام مغربي 100 ريال، مفتوح 24 ساعة. احجز عبر واتساب 0545266935.',
  keywords: [
    'مساج جدة',
    'مركز مساج',
    'حمام مغربي',
    'Lamsat Massage',
    'massage Jeddah',
    'Moroccan bath',
  ],
  openGraph: {
    title: 'مركز لمسة شموع الرفاهية للمساج — جدة',
    description:
      'مساج فاخر وحمام مغربي في حي الصفا، جدة. مفتوح 24 ساعة. احجز عبر واتساب.',
    type: 'website',
    locale: 'ar_SA',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${amiri.variable} ${cairo.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
