'use client';

import './styles.css';

import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type AutomationLevel = 'full' | 'ai-human' | 'human';

interface OrbitalNode {
  id: string;
  orbit: 1 | 2; // 1 = current (assets), 2 = what's next
  position: number; // Clock position (1-12) for angle
  automationLevel: AutomationLevel;
}

const ORBIT_RADII = { 1: 200, 2: 280 } as const;

// Orbit 1 = current work (assets). Orbit 2 = what's next. Sorted: orbit 1 first, then orbit 2 by clock position (12→1→2→…).
const orbitalNodes: OrbitalNode[] = [
  // { id: 'calendar', orbit: 2, position: 12, automationLevel: 'ai-human' },
  { id: 'market-analysis', orbit: 1, position: 12, automationLevel: 'full' },
  { id: 'brainstorming', orbit: 1, position: 2, automationLevel: 'ai-human' },
  { id: 'copywriting', orbit: 2, position: 3, automationLevel: 'ai-human' },
  { id: 'assets', orbit: 1, position: 5, automationLevel: 'full' },
  { id: 'video', orbit: 2, position: 7, automationLevel: 'human' },
  { id: 'scheduling', orbit: 2, position: 8, automationLevel: 'full' },
  { id: 'performance', orbit: 2, position: 10, automationLevel: 'ai-human' },
];

const automationColors: Record<AutomationLevel, string> = {
  full: '#4ECDC4',
  'ai-human': '#9B59B6',
  human: '#E76F51',
};

const automationLabels: Record<AutomationLevel, { en: string; es: string }> = {
  full: { en: 'Full automation', es: 'Automatización completa' },
  'ai-human': { en: 'AI + Human edit', es: 'IA + Edición humana' },
  human: { en: 'Human-driven', es: 'Dirigido por humanos' },
};

// Clock position (1–12) → angle in degrees. 12 = top (270°), 3 = right (0°), 6 = bottom (90°), 9 = left (180°). 30° per hour.
function clockToAngleDeg(position: number): number {
  return (((position * 30 - 90) % 360) + 360) % 360;
}

export function OrbitalSystem() {
  const { t, i18n } = useTranslation();
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [animationsComplete, setAnimationsComplete] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    const timer = setTimeout(() => setIsLoaded(true), 100);
    const nodeCount = orbitalNodes.length;
    const maxDelay = 400 + (nodeCount - 1) * 120 + 800;
    const completeTimer = setTimeout(() => setAnimationsComplete(true), maxDelay);

    return () => {
      window.removeEventListener('resize', checkMobile);
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, []);

  const handleNodeHover = useCallback((nodeId: string | null) => {
    setActiveNode(nodeId);
  }, []);

  const getNodePosition = (node: OrbitalNode) => {
    const angleDeg = clockToAngleDeg(node.position);
    const angleRad = (angleDeg * Math.PI) / 180;
    const radius = ORBIT_RADII[node.orbit];
    const x = Math.cos(angleRad) * radius;
    const y = Math.sin(angleRad) * radius;
    return { x, y };
  };

  const getAnimationDelay = (index: number) => 400 + index * 120;

  const currentLang = i18n.language?.startsWith('es') ? 'es' : 'en';

  if (isMobile) {
    // Mobile: Stacked vertical view
    return (
      <div className="orbital-mobile">
        <div className="orbital-mobile__core">
          <div className="orbital-mobile__core-inner">
            <span className="orbital-mobile__core-ordinal">{t('orbital.core.ordinalLabel')}</span>
            <span className="orbital-mobile__core-label">{t('orbital.core.titleLine1')}</span>
            <span className="orbital-mobile__core-label">{t('orbital.core.titleLine2')}</span>
          </div>
        </div>

        {/* Nodes as cards - same list order */}
        <div className="orbital-mobile__nodes">
          {orbitalNodes.map((node, index) => (
            <div
              key={node.id}
              className={`orbital-mobile__card orbital-mobile__card--orbit-${node.orbit}`}
              style={
                { '--node-color': automationColors[node.automationLevel] } as React.CSSProperties
              }
            >
              <span className="orbital-mobile__card-ordinal">#{index + 1}</span>
              <h3 className="orbital-mobile__card-title">{t(`orbital.nodes.${node.id}.title`)}</h3>
              <p className="orbital-mobile__card-description">
                {t(`orbital.nodes.${node.id}.description`)}
              </p>
              <div className="orbital-mobile__card-automation">
                <span
                  className="orbital-mobile__card-badge"
                  style={{ backgroundColor: automationColors[node.automationLevel] }}
                >
                  {automationLabels[node.automationLevel][currentLang]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="orbital-system">
      {/* Orbit rings: 1 = current (assets), 2 = what's next */}
      <svg className="orbital-system__rings" viewBox="-430 -430 860 860">
        <circle className="orbital-ring orbital-ring--1" cx="0" cy="0" r={ORBIT_RADII[1]} />
        <circle className="orbital-ring orbital-ring--2" cx="0" cy="0" r={ORBIT_RADII[2]} />
      </svg>

      {/* Core sphere - hover reveals description like orbit node cards */}
      <div className="orbital-core">
        <div className="orbital-core__inner">
          <div className="orbital-core__content">
            <span className="orbital-core__ordinal">{t('orbital.core.ordinalLabel')}</span>
            <span className="orbital-core__label">{t('orbital.core.titleLine1')}</span>
            <span className="orbital-core__label">{t('orbital.core.titleLine2')}</span>
          </div>
          <div className="orbital-core__card">
            <p className="orbital-core__card-text">{t('orbital.core.description')}</p>
          </div>
        </div>
        <div className="orbital-core__glow" />
      </div>

      {/* Orbital nodes - appear in list order */}
      {orbitalNodes.map((node, index) => {
        const { x, y } = getNodePosition(node);
        const delay = getAnimationDelay(index);
        const isActive = activeNode === node.id;
        const isFaded = activeNode !== null && !isActive;
        const isLeftSide = node.position >= 7 && node.position <= 11;
        const ordinal = index + 1;

        return (
          <div
            key={node.id}
            className={`orbital-node orbital-node--orbit-${node.orbit} ${isLoaded ? 'orbital-node--visible' : ''} ${animationsComplete ? 'orbital-node--ready' : ''} ${isActive ? 'orbital-node--active' : ''} ${isFaded ? 'orbital-node--faded' : ''}`}
            style={
              {
                '--x': `${x}px`,
                '--y': `${y}px`,
                '--delay': `${delay}ms`,
                '--node-color': automationColors[node.automationLevel],
              } as React.CSSProperties
            }
            onMouseEnter={() => handleNodeHover(node.id)}
            onMouseLeave={() => handleNodeHover(null)}
          >
            <div className="orbital-node__badge">
              <span className="orbital-node__ordinal">#{ordinal}</span>
              <span className="orbital-node__title">{t(`orbital.nodes.${node.id}.title`)}</span>
            </div>

            <div
              className={`orbital-node__card ${isLeftSide ? 'orbital-node__card--left' : ''} ${isActive ? 'visible' : ''}`}
            >
              <h4 className="orbital-node__card-title">{t(`orbital.nodes.${node.id}.title`)}</h4>
              <p className="orbital-node__card-description">
                {t(`orbital.nodes.${node.id}.description`)}
              </p>
              <div className="orbital-node__card-automation">
                <span
                  className="orbital-node__card-badge"
                  style={{ backgroundColor: automationColors[node.automationLevel] }}
                >
                  {automationLabels[node.automationLevel][currentLang]}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
