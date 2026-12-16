import type { Metadata } from 'next';
import { PLANS } from '@/content/site';
import { PlansPage } from '@/shared/components/plans/PlansPage';

export const metadata: Metadata = {
  title: PLANS.metadata.title,
  description: PLANS.metadata.description,
  alternates: { canonical: '/planes' },
};

export default function Page() {
  return <PlansPage />;
}
