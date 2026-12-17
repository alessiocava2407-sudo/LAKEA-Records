"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LakeaIsland } from "./Logo";

const links = [
  { href: "#produzioni", label: "Produzioni" },
  { href: "#catalogo", label: "Catalogo" },
  { href: "#studio", label: "Studio" },
  { href: "#metodo", label: "Metodo" },
];

type NavbarDisplay = "expanded" | "opening" | "closed";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hoverCapable, setHoverCapable] = useState(false);
  const [display, setDisplay] = useState<NavbarDisplay>("expanded");
  const [hotzoneSuppressed, setHotzoneSuppressed] = useState(false);
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const openTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    let previousScrolled = window.scrollY >= 120;
    const onScroll = () => {
      const nextScrolled = window.scrollY >= 120;
      if (nextScrolled === previousScrolled) return;
      previousScrolled = nextScrolled;
      setScrolled(nextScrolled);
      setDisplay(nextScrolled ? "closed" : "expanded");
      if (!nextScrolled) setHotzoneSuppressed(false);
    };
    const syncInitialScroll = () => {
      previousScrolled = window.scrollY >= 120;
      setScrolled(previousScrolled);
      setDisplay(previousScrolled ? "closed" : "expanded");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const frame = window.requestAnimationFrame(syncInitialScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine)");
    const updateHoverCapability = () => {
      setHoverCapable(media.matches);
      if (!media.matches) setDisplay("expanded");
      else if (window.scrollY >= 120) setDisplay("closed");
    };

    const frame = window.requestAnimationFrame(updateHoverCapability);
    media.addEventListener("change", updateHoverCapability);
    return () => {
      window.cancelAnimationFrame(frame);
      media.removeEventListener("change", updateHoverCapability);
    };
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
      if (openTimer.current !== null) window.clearTimeout(openTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  const clearCloseTimer = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const clearOpenTimer = () => {
    if (openTimer.current !== null) {
      window.clearTimeout(openTimer.current);
      openTimer.current = null;
    }
  };

  const showNavbar = () => {
    clearCloseTimer();
    if (display !== "closed") return;
    if (reduceMotion) {
      setDisplay("expanded");
      return;
    }
    setDisplay("opening");
    clearOpenTimer();
    openTimer.current = window.setTimeout(() => {
      setDisplay((current) => (current === "opening" ? "expanded" : current));
      openTimer.current = null;
    }, 260);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    clearOpenTimer();
    closeTimer.current = window.setTimeout(() => {
      setDisplay("closed");
      closeTimer.current = null;
    }, 300);
  };

  const closeAfterNavigation = () => {
    setOpen(false);
    if (!hoverCapable) return;
    setHotzoneSuppressed(true);
    clearCloseTimer();
    clearOpenTimer();
    closeTimer.current = window.setTimeout(() => {
      if (window.scrollY >= 120) setDisplay("closed");
      closeTimer.current = null;
    }, 120);
  };

  const showContent = !hoverCapable || !scrolled || display === "expanded";
  const isExpanded = showContent;
  const isOpening = hoverCapable && scrolled && display === "opening";

  return (
    <>
      {hoverCapable && scrolled && (
        <button
          type="button"
          aria-label="Mostra la navigazione"
          tabIndex={display === "closed" && !hotzoneSuppressed ? 0 : -1}
          onMouseEnter={() => {
            if (!hotzoneSuppressed) showNavbar();
          }}
          onMouseLeave={(event) => {
            if (
              event.relatedTarget instanceof Node &&
              navRef.current?.contains(event.relatedTarget)
            ) {
              return;
            }
            if (hotzoneSuppressed) {
              setHotzoneSuppressed(false);
              return;
            }
            scheduleClose();
          }}
          onFocus={() => {
            setHotzoneSuppressed(false);
            showNavbar();
            window.setTimeout(() => {
              navRef.current?.querySelector<HTMLAnchorElement>("a[href]")?.focus();
            }, reduceMotion ? 0 : 320);
          }}
          onClick={() => {
            setHotzoneSuppressed(false);
            showNavbar();
          }}
          className={`pointer-events-auto fixed left-1/2 top-0 z-40 flex h-[50px] w-[380px] max-w-[calc(100vw-32px)] -translate-x-1/2 items-start justify-center bg-transparent transition-opacity duration-150 ${
            display === "closed" && !hotzoneSuppressed ? "opacity-100" : "opacity-0"
          }`}
        >
          <span
            aria-hidden="true"
            className="mt-1.5 h-1.5 w-12 rounded-full bg-[#161412]/25"
          />
        </button>
      )}

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
        <motion.nav
          ref={navRef}
          aria-label="Navigazione principale"
          aria-hidden={!showContent}
          inert={!showContent}
          onMouseEnter={showNavbar}
          onMouseLeave={() => {
            if (hoverCapable && scrolled) scheduleClose();
          }}
          animate={{
            width: isExpanded ? "100%" : 56,
            y: isExpanded ? 0 : isOpening ? -24 : -110,
            opacity: isExpanded || isOpening ? 1 : 0,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 360, damping: 30 }
          }
          className="pointer-events-auto relative shrink-0"
          style={{
            maxWidth: 1400,
            pointerEvents: isExpanded || isOpening ? "auto" : "none",
          }}
        >
          <div className="relative h-16 w-full overflow-hidden rounded-full border border-[rgba(22,20,18,0.08)] bg-[#F5EFE6]/92 shadow-[0_8px_30px_rgba(22,20,18,0.06)] backdrop-blur-md">
            <motion.div
              animate={{ opacity: showContent ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18, delay: showContent ? 0.08 : 0 }}
              className="grid h-[64px] w-[calc(100vw-24px)] max-w-[1400px] shrink-0 grid-cols-[1fr_auto_1fr] items-center px-4 sm:w-[calc(100vw-40px)] sm:px-6 sm:pr-8"
            >
              <a href="#top" className="flex items-center text-ink" aria-label="LAKEA home">
                <LakeaIsland className="h-auto w-11 text-[#161412] opacity-100" stroke="currentColor" strokeWidth="2.2" />
              </a>

              <div className="hidden items-center justify-center gap-8 text-ink/75 md:flex">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeAfterNavigation}
                    className="text-[14px] font-medium tracking-[0.01em] transition-colors duration-300 hover:text-sea"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3">
                <a
                  href="#contatti"
                  onClick={closeAfterNavigation}
                  className="hidden items-center gap-2 rounded-full bg-sea px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(44,107,124,0.22)] transition-[transform,background-color] duration-300 hover:-translate-y-px hover:bg-[#205C70] sm:inline-flex"
                >
                  Contattaci
                </a>

                <button
                  className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full text-ink transition-colors hover:bg-ink/5 md:hidden"
                  aria-label={open ? "Chiudi menu" : "Apri menu"}
                  aria-expanded={open}
                  aria-controls="mobile-nav"
                  onClick={() => setOpen((value) => !value)}
                >
                  <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
                  <span className={`block h-[1.5px] w-5 bg-current transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
                  <span className={`block h-[1.5px] w-5 bg-current transition-transform duration-300 ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
                </button>
              </div>
            </motion.div>
          </div>

          <div
            id="mobile-nav"
            className={`absolute inset-x-0 top-16 overflow-hidden rounded-b-3xl bg-[#F5EFE6]/95 transition-[max-height,opacity] duration-500 md:hidden ${
              open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="flex flex-col gap-1 border-t border-[rgba(22,20,18,0.06)] px-6 pb-6 pt-2 text-ink/85">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeAfterNavigation}
                  className="py-3 text-[15px] font-medium transition-colors hover:text-sea"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contatti"
                onClick={closeAfterNavigation}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-sea px-5 py-3 text-[14px] font-semibold text-white"
              >
                Contattaci
              </a>
            </div>
          </div>
        </motion.nav>
      </header>
    </>
  );
}
