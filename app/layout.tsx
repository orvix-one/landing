import Script from 'next/script';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CONTACT, SITE } from '@/content/site';
import { THEME_INIT_SCRIPT } from '@/shared/components/ui/ThemeToggle/theme';
import { geist, geistMono, instrument } from './fonts';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  title: SITE.title,
  description: SITE.description,
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: `${SITE.url}/`,
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: SITE.title, type: 'image/png' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  icons: { icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0C0A14' },
    { media: '(prefers-color-scheme: light)', color: '#F7F5FC' },
  ],
  colorScheme: 'dark light',
};

// PLACEHOLDER: contact data comes from content/site.ts; fill in the street address there.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  email: CONTACT.email,
  telephone: CONTACT.whatsapp,
  image: `${SITE.url}${SITE.ogImage}`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.address.streetAddress,
    addressLocality: CONTACT.address.locality,
    addressRegion: CONTACT.address.region,
    addressCountry: CONTACT.address.country,
  },
  areaServed: ['BO', 'Latin America'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${instrument.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
