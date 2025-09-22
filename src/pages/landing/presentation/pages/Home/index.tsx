import './styles.css';
import BriefcaseIcon from '@icons/briefcase.svg';
import CodeIcon from '@icons/code.svg';
import GlobeIcon from '@icons/globe.svg';
import PhoneIcon from '@icons/phone.svg';
import UsersIcon from '@icons/users.svg';
import { useTranslation } from 'react-i18next';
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

  return (
    <LandingLayout>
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
    </LandingLayout>
  );
}
