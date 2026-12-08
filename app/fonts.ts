import { Geist, Geist_Mono, Instrument_Sans } from 'next/font/google';

export const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
});

// Geist is reserved for the "orvix" wordmark.
export const geist = Geist({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-geist',
  display: 'swap',
});

export const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
});
