"use client";

import { ReactNode, useEffect, useState } from "react";
import clsx from "clsx";
import Footer from "@/shared/components/layouts/Footer";
import Header from "@/shared/components/layouts/Header";

type Props = {
  children: ReactNode;
};

export default function MainLayout({ children }: Props) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={clsx("landing_layout")}>
      <Header isScrolled={isScrolled} />
      <div
        className={clsx("landing_layout__content", {
          "landing_layout__content--scrolled": isScrolled,
        })}
      >
        {children}
      </div>
      <Footer />
    </div>
  );
}
