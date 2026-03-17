import { Figtree } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';
import { DEFAULT_LOCALE, type Locale } from '@/i18n/config';
import { getRequestLocale } from '@/i18n/server';
import Providers from './providers';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
});

const META_TEXT_BY_LOCALE: Record<
  Locale,
  {
    title: string;
    description: string;
  }
> = {
  es: {
    title: 'Orvix - Inteligencia para tu marca',
    description: 'El agente de marketing inteligente para tu marca',
  },
  en: {
    title: 'Orvix - Intelligent marketing for your brand',
    description: 'The intelligent marketing agent for your brand',
  },
};

const OG_LOCALE_BY_LOCALE: Record<Locale, string> = {
  es: 'es_ES',
  en: 'en_US',
};

export async function generateMetadata(): Promise<Metadata> {
  const requestLocale = await getRequestLocale();
  const locale = (Object.keys(META_TEXT_BY_LOCALE) as Locale[]).includes(requestLocale)
    ? requestLocale
    : DEFAULT_LOCALE;

  const { title, description } = META_TEXT_BY_LOCALE[locale];
  const ogLocale = OG_LOCALE_BY_LOCALE[locale] ?? OG_LOCALE_BY_LOCALE[DEFAULT_LOCALE];

  return {
    metadataBase: new URL('https://orvix.one'),
    alternates: {
      canonical: '/',
    },
    robots: {
      index: true,
      follow: true,
    },
    title,
    description,
    openGraph: {
      type: 'website',
      locale: ogLocale,
      url: 'https://orvix.one/',
      title,
      description,
      siteName: 'Orvix',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: title,
          type: 'image/png',
        },
      ],
    },
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();

  return (
    <html lang={locale}>
      <body className={`${figtree.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
