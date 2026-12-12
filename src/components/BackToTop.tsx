"use client";

import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Torna in cima alla pagina"
      className={`back-to-top group fixed z-[60] right-4 bottom-4 sm:right-6 sm:bottom-6 ${
        visible ? "back-to-top--visible" : ""
      }`}
    >
      <span className="back-to-top__button">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="M5.5 11.5 12 5l6.5 6.5" />
        </svg>
      </span>

      <span className="back-to-top__label" aria-hidden="true">
        Torna su
      </span>
    </button>
  );
}
