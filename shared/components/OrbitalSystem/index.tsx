'use client';

import './styles.css';

import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type AutomationLevel = 'full' | 'ai-human' | 'human';

interface OrbitalNode {
  id: string;
  orbit: 1 | 2 | 3;
  position: number; // Clock position (1-12)
  automationLevel: AutomationLevel;
}

const orbitalNodes: OrbitalNode[] = [
  // Orbit 1 - Planning (Closest)
  { id: 'calendar', orbit: 1, position: 12, automationLevel: 'ai-human' },

  // Orbit 2 - Creation (Middle)
  { id: 'brainstorming', orbit: 2, position: 2, automationLevel: 'ai-human' },
  { id: 'copywriting', orbit: 2, position: 5, automationLevel: 'ai-human' },
  { id: 'assets', orbit: 2, position: 8, automationLevel: 'full' },
  { id: 'video', orbit: 2, position: 10, automationLevel: 'human' },

  // Orbit 3 - Execution (Outer)
  { id: 'scheduling', orbit: 3, position: 3, automationLevel: 'full' },
  { id: 'performance', orbit: 3, position: 9, automationLevel: 'human' },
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

// Convert clock position (1-12) to angle in degrees
function clockToAngle(position: number): number {
  // 12 o'clock = -90 degrees (top), then clockwise
  return (position - 3) * 30;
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

    // Trigger load animation
    const timer = setTimeout(() => setIsLoaded(true), 100);

    // Mark animations as complete after all nodes have appeared
    const maxDelay = 800 + 2 * 400 + (12 / 12) * 200 + 800; // ~2800ms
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

  const getOrbitRadius = (orbit: 1 | 2 | 3): number => {
    const radii = { 1: 170, 2: 270, 3: 370 };
    return radii[orbit];
  };

  const getNodePosition = (node: OrbitalNode) => {
    const angle = clockToAngle(node.position);
    const radius = getOrbitRadius(node.orbit);
    const x = Math.cos((angle * Math.PI) / 180) * radius;
    const y = Math.sin((angle * Math.PI) / 180) * radius;
    return { x, y };
  };

  const getAnimationDelay = (node: OrbitalNode): number => {
    const baseDelay = 800;
    const orbitDelay = (node.orbit - 1) * 400;
    const positionDelay = (node.position / 12) * 200;
    return baseDelay + orbitDelay + positionDelay;
  };

  const currentLang = i18n.language?.startsWith('es') ? 'es' : 'en';

  if (isMobile) {
    // Mobile: Stacked vertical view
    return (
      <div className="orbital-mobile">
        {/* Core */}
        <div className="orbital-mobile__core">
          <div className="orbital-mobile__core-inner">
            <span className="orbital-mobile__core-label">MARCA y</span>
            <span className="orbital-mobile__core-label">ESTRATEGIA</span>
          </div>
        </div>

        {/* Nodes as cards */}
        <div className="orbital-mobile__nodes">
          {orbitalNodes.map((node) => (
            <div
              key={node.id}
              className="orbital-mobile__card"
              style={
                { '--node-color': automationColors[node.automationLevel] } as React.CSSProperties
              }
            >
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
      {/* Orbit rings */}
      <svg className="orbital-system__rings" viewBox="-430 -430 860 860">
        <circle className="orbital-ring" cx="0" cy="0" r="170" />
        <circle className="orbital-ring" cx="0" cy="0" r="270" />
        <circle className="orbital-ring" cx="0" cy="0" r="370" />
      </svg>

      {/* Core sphere */}
      <div className="orbital-core">
        <div className="orbital-core__inner">
          <span className="orbital-core__label">MARCA · ESTRATEGIA</span>
        </div>
        <div className="orbital-core__glow" />
      </div>

      {/* Orbital nodes */}
      {orbitalNodes.map((node) => {
        const { x, y } = getNodePosition(node);
        const delay = getAnimationDelay(node);
        const isActive = activeNode === node.id;
        const isFaded = activeNode !== null && !isActive;
        // Cards appear on left for nodes on left side of orbit (positions 7-11)
        const isLeftSide = node.position >= 7 && node.position <= 11;

        return (
          <div
            key={node.id}
            className={`orbital-node ${isLoaded ? 'orbital-node--visible' : ''} ${animationsComplete ? 'orbital-node--ready' : ''} ${isActive ? 'orbital-node--active' : ''} ${isFaded ? 'orbital-node--faded' : ''}`}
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
              <span className="orbital-node__title">{t(`orbital.nodes.${node.id}.title`)}</span>
            </div>

            {/* Detail card */}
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
