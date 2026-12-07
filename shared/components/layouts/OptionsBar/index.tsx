'use client';

import './styles.css';

import { useEffect, useState } from 'react';
import {
  DEFAULT_OPTIONS,
  OPTION_GROUPS,
  type OptionKey,
  type Options,
  STORAGE_KEY,
} from './options';

export default function OptionsBar() {
  const [options, setOptions] = useState<Options>(DEFAULT_OPTIONS);

  useEffect(() => {
    const root = document.documentElement;
    setOptions(
      Object.fromEntries(
        OPTION_GROUPS.map(({ key }) => [
          key,
          root.getAttribute(`data-${key}`) ?? DEFAULT_OPTIONS[key],
        ])
      ) as Options
    );
  }, []);

  const select = (key: OptionKey, value: string) => {
    const next = { ...options, [key]: value };
    setOptions(next);
    document.documentElement.setAttribute(`data-${key}`, value);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be blocked (private mode); the choice still applies for this visit.
    }
  };

  return (
    <div className="options-bar" role="toolbar" aria-label="Opciones de marca (temporal)">
      <div className="options-bar__inner">
        {OPTION_GROUPS.map((group) => (
          <div key={group.key} className="options-bar__group" role="group" aria-label={group.label}>
            <span className="options-bar__label">{group.label}</span>
            {group.choices.map((choice) => (
              <button
                key={choice.value}
                type="button"
                className="options-bar__choice"
                aria-pressed={options[group.key] === choice.value}
                onClick={() => select(group.key, choice.value)}
              >
                {choice.label}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
