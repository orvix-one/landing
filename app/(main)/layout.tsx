import type { ReactNode } from 'react';
import { NAV } from '@/content/site';
import Footer from '@/shared/components/layouts/Footer';
import Header from '@/shared/components/layouts/Header';
import OptionsBar from '@/shared/components/layouts/OptionsBar';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="layout">
      <a href="#contenido" className="skip-link">
        {NAV.skipLink}
      </a>
      <OptionsBar />
      <Header />
      <main id="contenido" className="layout__content">
        {children}
      </main>
      <Footer />
    </div>
  );
}
