/**
 * TEMP brand options bar: each option is a data attribute on <html>, persisted in localStorage.
 * Delete this folder, its script in app/layout.tsx and the `--options-bar-height` usages to remove it.
 */

export const OPTION_GROUPS = [
  {
    key: 'font',
    label: 'Fuente',
    choices: [
      { value: 'instrument', label: 'Instrument' },
      { value: 'geist', label: 'Geist' },
      { value: 'figtree', label: 'Figtree' },
    ],
  },
  {
    key: 'logo',
    label: 'Logo',
    choices: [
      { value: 'centrado', label: 'Centrado' },
      { value: 'vertical', label: 'Vertical' },
      { value: 'fino', label: 'Fino' },
    ],
  },
  {
    key: 'lockup',
    label: 'Uso',
    choices: [
      { value: 'replace', label: 'Reemplaza la O' },
      { value: 'above', label: 'Arriba' },
    ],
  },
] as const;

export type OptionKey = (typeof OPTION_GROUPS)[number]['key'];
export type Options = Record<OptionKey, string>;

export const STORAGE_KEY = 'orvix-options';

export const DEFAULT_OPTIONS = Object.fromEntries(
  OPTION_GROUPS.map((group) => [group.key, group.choices[0].value])
) as Options;

export const htmlDataAttributes = Object.fromEntries(
  OPTION_GROUPS.map((group) => [`data-${group.key}`, DEFAULT_OPTIONS[group.key]])
);

// Runs before paint so a stored choice never flashes the defaults first.
export const OPTIONS_INIT_SCRIPT = `try{var o=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY
)})||'{}');for(var k in o)document.documentElement.setAttribute('data-'+k,o[k])}catch(e){}`;
