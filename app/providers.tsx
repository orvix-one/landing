"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import i18n from "@/i18n";

export default function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const stored =
      window.localStorage.getItem("orvixLng") || window.localStorage.getItem("i18nextLng");
    if (stored && i18n.language !== stored) {
      i18n.changeLanguage(stored);
    }

    const handleChange = (lng: string) => {
      try {
        window.localStorage.setItem("orvixLng", lng);
        window.localStorage.setItem("i18nextLng", lng);
        document.cookie = `orvixLng=${lng}; path=/; max-age=31536000; samesite=lax`;
      } catch {}
      document.documentElement.lang = lng;
    };

    i18n.on("languageChanged", handleChange);
    return () => {
      i18n.off("languageChanged", handleChange);
    };
  }, []);

  return children;
}
