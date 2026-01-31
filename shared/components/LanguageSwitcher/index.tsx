"use client";

import { useTranslation } from "react-i18next";
import "./styles.css";
type Props = {
  className?: string;
};

export default function LanguageSwitcher({ className = "" }: Props) {
  const { i18n } = useTranslation();

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <div className={`language-switcher ${className}`}>
      <button
        className={`language-switcher__button ${
          i18n.language === "es" ? "language-switcher__button--active" : ""
        }`}
        onClick={() => handleLanguageChange("es")}
        type="button"
      >
        ES
      </button>
      /
      <button
        className={`language-switcher__button ${
          i18n.language === "en" ? "language-switcher__button--active" : ""
        }`}
        onClick={() => handleLanguageChange("en")}
        type="button"
      >
        EN
      </button>
    </div>
  );
}
