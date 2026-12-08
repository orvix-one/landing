import Script from 'next/script';
import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CONTACT, SITE } from '@/content/site';
import { THEME_INIT_SCRIPT } from '@/shared/components/ui/ThemeToggle/theme';
import { geist, geistMono, instrument } from './fonts';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  robots: { index: true, follow: true },
  title: SITE.title,
  description: SITE.description,
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
  },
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
  image: `${SITE.url}/opengraph-image`,
  logo: `${SITE.url}/brand/icon-512.png`,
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
