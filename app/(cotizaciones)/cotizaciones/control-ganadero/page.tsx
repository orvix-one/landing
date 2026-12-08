import './styles.css';

import type { Metadata } from 'next';
import { SITE } from '@/content/site';
import { OrvixIntro } from '@/shared/components/quote/OrvixIntro';
import { QuoteGate } from '@/shared/components/quote/QuoteGate';
import { isUnlocked, QUOTE_PATH } from './access';
import { unlock } from './actions';
import { Proposal } from './Proposal';

export const dynamic = 'force-dynamic';

const title = 'Relevamiento técnico · Orvix by Nexora';
const description = 'Propuesta de relevamiento técnico y de procesos.';
// A page-level openGraph replaces the root one, so the root opengraph-image must be re-declared.
const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: SITE.title };

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.name,
    title,
    description,
    images: OG_IMAGE,
  },
  twitter: { card: 'summary_large_image', title, description, images: OG_IMAGE },
  alternates: { canonical: QUOTE_PATH },
  robots: { index: false, follow: false },
};

export default async function ControlGanaderoPage() {
  if (!(await isUnlocked())) {
    return <QuoteGate action={unlock} />;
  }

  return (
    <OrvixIntro>
      <Proposal />
    </OrvixIntro>
  );
}
