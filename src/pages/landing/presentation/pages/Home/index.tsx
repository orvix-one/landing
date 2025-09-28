import './styles.css';
import BriefcaseIcon from '@icons/briefcase.svg';
import CodeIcon from '@icons/code.svg';
import CpuIcon from '@icons/cpu.svg';
import GlobeIcon from '@icons/globe.svg';
import HeartIcon from '@icons/heart.svg';
import LightbulbIcon from '@icons/lightbulb.svg';
import PhoneIcon from '@icons/phone.svg';
import TrendingUpIcon from '@icons/trending-up.svg';
import UsersIcon from '@icons/users.svg';
import { Button } from 'primereact/button';
import { useTranslation } from 'react-i18next';
import SEO from '@/components/SEO';
import LandingLayout from '@/layouts/Landing';

type Props = {
  className?: string;
};

interface BenefitCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

interface AdvantageCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export default function LandingHome({ className = '' }: Props) {
  const { t } = useTranslation();

  const benefits: BenefitCard[] = [
    {
      id: 'software',
      title: t('home.benefits.software.title'),
      description: t('home.benefits.software.description'),
      icon: CodeIcon,
    },
    {
      id: 'lowcode',
      title: t('home.benefits.lowcode.title'),
      description: t('home.benefits.lowcode.description'),
      icon: GlobeIcon,
    },
    {
      id: 'digital',
      title: t('home.benefits.digital.title'),
      description: t('home.benefits.digital.description'),
      icon: BriefcaseIcon,
    },
    {
      id: 'web',
      title: t('home.benefits.web.title'),
      description: t('home.benefits.web.description'),
      icon: PhoneIcon,
    },
    {
      id: 'team',
      title: t('home.benefits.team.title'),
      description: t('home.benefits.team.description'),
      icon: UsersIcon,
    },
  ];

  const advantages: AdvantageCard[] = [
    {
      id: 'agility',
      title: t('home.advantages.agility.title'),
      description: t('home.advantages.agility.description'),
      icon: TrendingUpIcon,
    },
    {
      id: 'ai',
      title: t('home.advantages.ai.title'),
      description: t('home.advantages.ai.description'),
      icon: CpuIcon,
    },
    {
      id: 'talent',
      title: t('home.advantages.talent.title'),
      description: t('home.advantages.talent.description'),
      icon: GlobeIcon,
    },
    {
      id: 'scalability',
      title: t('home.advantages.scalability.title'),
      description: t('home.advantages.scalability.description'),
      icon: TrendingUpIcon,
    },
    {
      id: 'innovation',
      title: t('home.advantages.innovation.title'),
      description: t('home.advantages.innovation.description'),
      icon: LightbulbIcon,
    },
    {
      id: 'customer',
      title: t('home.advantages.customer.title'),
      description: t('home.advantages.customer.description'),
      icon: HeartIcon,
    },
  ];

  return (
    <LandingLayout>
      <SEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        keywords={t('seo.home.keywords')}
        url="https://ORBiS.lat/"
      />
      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero__container">
          <div className="home-hero__content">
            <div className="home-hero__text">
              <div className="home-hero__title">
                {t('home.hero.title')}{' '}
                <span className="home-hero__title--highlight">{t('home.hero.titleHighlight')}</span>
              </div>
              <p className="home-hero__subtitle">{t('home.hero.subtitle')}</p>

              <Button outlined className="home-hero__cta">
                {t('home.hero.cta')}
              </Button>
            </div>
            <div className="home-hero__visual">
              <div className="home-hero__globe">
                <div className="home-hero__globe-dots" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="home-benefits">
        <div className="home-benefits__container">
          <div className="home-benefits__header">
            <span className="home-benefits__badge">{t('home.benefits.badge')}</span>
            <h2 className="home-benefits__title">{t('home.benefits.description')}</h2>
          </div>

          <div className="home-benefits__grid">
            {benefits.map((benefit) => (
              <div key={benefit.id} className="home-benefits__card">
                <div className="home-benefits__card-icon">
                  <benefit.icon />
                </div>
                <h3 className="home-benefits__card-title">{benefit.title}</h3>
                <p className="home-benefits__card-description">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="home-cta">
        <div className="home-cta__container">
          <div className="home-cta__content">
            <h2 className="home-cta__title">{t('home.cta.title')}</h2>
            <Button outlined className="home-cta__button">
              {t('home.cta.button')}
            </Button>
          </div>
        </div>
      </section>

      {/* Why ORBiS Cores Stands Out Section */}
      <section className="home-advantages">
        <div className="home-advantages__container">
          <div className="home-advantages__header">
            <h2 className="home-advantages__title">{t('home.advantages.title')}</h2>
            <p className="home-advantages__description">{t('home.advantages.description')}</p>
          </div>

          <div className="home-advantages__grid">
            {advantages.map((advantage) => (
              <div key={advantage.id} className="home-advantages__card">
                <div className="home-advantages__card-icon">
                  <advantage.icon />
                </div>
                <h3 className="home-advantages__card-title">{advantage.title}</h3>
                <p className="home-advantages__card-description">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
