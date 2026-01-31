'use client';

import { useEffect, useState } from 'react';
import { MEDIA_QUERIES } from '@/data/mediaQueries';

type Callback = (matches: boolean) => void;

type MediaQueryKey = keyof typeof MEDIA_QUERIES;

// biome-ignore lint/suspicious/noEmptyBlockStatements: Using an empty block for a no-op default callback is intentional.
function useMediaQueryListener(queryKey: MediaQueryKey, callback: Callback = () => {}) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MEDIA_QUERIES[queryKey]);

    callback(mediaQuery.matches);
    setMatches(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      callback(event.matches);
      setMatches(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [queryKey, callback]);

  return { matches };
}

export default useMediaQueryListener;
