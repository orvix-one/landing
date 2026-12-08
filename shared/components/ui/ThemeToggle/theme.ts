export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'orvix-theme';

// Runs before paint: the stored choice wins, otherwise the system preference.
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t}catch(e){}`;
