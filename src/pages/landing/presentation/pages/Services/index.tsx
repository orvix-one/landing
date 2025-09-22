import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import LandingLayout from '@/layouts/Landing';
import ServiceMockup from './components/ServiceMockup';
import './styles.css';
import AiIcon from '@icons/ai.svg';
import BriefcaseIcon from '@icons/briefcase.svg';
import CodeIcon from '@icons/code.svg';
import GlobeIcon from '@icons/globe.svg';
import PhoneIcon from '@icons/phone.svg';
import ShoppingCartIcon from '@icons/shopping-cart.svg';
import UsersIcon from '@icons/users.svg';
import SEO from '@/components/SEO';

interface Service {
  id: string;
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  description: string;
  features: string[];
}

export default function Services() {
  const [activeTab, setActiveTab] = useState('software');
  const { t } = useTranslation();

  const services: Service[] = [
    {
      id: 'software',
      title: t('services.software.title'),
      icon: CodeIcon,
      description: t('services.software.description'),
      features: [
        t('services.software.features.0'),
        t('services.software.features.1'),
        t('services.software.features.2'),
        t('services.software.features.3'),
      ],
    },
    {
      id: 'mobile',
      title: t('services.mobile.title'),
      icon: PhoneIcon,
      description: t('services.mobile.description'),
      features: [
        t('services.mobile.features.0'),
        t('services.mobile.features.1'),
        t('services.mobile.features.2'),
        t('services.mobile.features.3'),
      ],
    },
    {
      id: 'ai',
      title: t('services.ai.title'),
      icon: AiIcon,
      description: t('services.ai.description'),
      features: [
        t('services.ai.features.0'),
        t('services.ai.features.1'),
        t('services.ai.features.2'),
        t('services.ai.features.3'),
      ],
    },
    {
      id: 'web',
      title: t('services.web.title'),
      icon: GlobeIcon,
      description: t('services.web.description'),
      features: [
        t('services.web.features.0'),
        t('services.web.features.1'),
        t('services.web.features.2'),
        t('services.web.features.3'),
      ],
    },
    {
      id: 'ecommerce',
      title: t('services.ecommerce.title'),
      icon: ShoppingCartIcon,
      description: t('services.ecommerce.description'),
      features: [
        t('services.ecommerce.features.0'),
        t('services.ecommerce.features.1'),
        t('services.ecommerce.features.2'),
        t('services.ecommerce.features.3'),
      ],
    },
    {
      id: 'team',
      title: t('services.team.title'),
      icon: UsersIcon,
      description: t('services.team.description'),
      features: [
        t('services.team.features.0'),
        t('services.team.features.1'),
        t('services.team.features.2'),
        t('services.team.features.3'),
      ],
    },
    {
      id: 'partnership',
      title: t('services.partnership.title'),
      icon: BriefcaseIcon,
      description: t('services.partnership.description'),
      features: [
        t('services.partnership.features.0'),
        t('services.partnership.features.1'),
        t('services.partnership.features.2'),
        t('services.partnership.features.3'),
      ],
    },
  ];

  return (
    <LandingLayout>
      <SEO
        title={t('seo.services.title')}
        description={t('seo.services.description')}
        keywords={t('seo.services.keywords')}
        url="https://boring.lat/services"
      />
      <div className="services-page">
        {/* Header Section */}
        <div className="services-page__header">
          <div className="services-page__header-container">
            <div className="services-page__header-title">{t('services.title')}</div>
            <p className="services-page__header-description">{t('services.description')}</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="services-page__nav">
          <div className="services-page__nav-container">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`services-page__nav-tab ${
                  activeTab === service.id ? 'services-page__nav-tab--active' : ''
                }`}
              >
                <service.icon className="services-page__nav-tab-icon" />
                <span className="services-page__nav-tab-text">{service.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Service Content Sections */}
        <div className="services-page__sections-container">
          {services.map((service) => (
            <div
              key={service.id}
              className={`services-page__section ${
                activeTab === service.id ? 'services-page__section--active' : ''
              }`}
            >
              <div className="services-page__section-container">
                <div className="services-page__section-content">
                  {/* Left Content */}
                  <div className="services-page__section-info">
                    <div className="services-page__section-header">
                      <service.icon className="services-page__section-icon" />
                      <h2 className="services-page__section-title">{service.title}</h2>
                    </div>

                    <p className="services-page__section-description">{service.description}</p>

                    <ul className="services-page__section-features">
                      {service.features.map((feature, index) => (
                        <li key={index} className="services-page__section-feature">
                          <span className="services-page__section-feature-bullet">●</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right Visual */}
                  <div className="services-page__section-visual">
                    <ServiceMockup serviceId={service.id} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LandingLayout>
  );
}
