import './styles.css';

import type { Metadata } from 'next';
import { OrvixIntro } from '@/shared/components/quote/OrvixIntro';
import { QuoteGate } from '@/shared/components/quote/QuoteGate';
import { isUnlocked, QUOTE_PATH } from './access';
import { unlock } from './actions';
import { Proposal } from './Proposal';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Relevamiento técnico · Orvix by Nexora',
  description: 'Propuesta de relevamiento técnico y de procesos.',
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
