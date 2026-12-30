"use client";

import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX, LuPause, LuPlay } from "react-icons/lu";
import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";

import { useEffects } from "./MotionProvider";
import { Sigil } from "./Engraving";

const destinations = [
  { id: "sobre", key: "about" },
  { id: "habilidades", key: "skills" },
  { id: "projetos", key: "projects" },

  { id: "trajetoria", key: "experience" },
] as const;

export function GlobalAffordances() {
  const progressRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const { locale, isEnglish, toggleLocale } = useLanguage();
  const text = copy[locale];
  const { effectsEnabled, toggleEffects } = useEffects();

  // Read layout once per frame, even during rapid scrolling.
  useEffect(() => {
    const sections = ["inicio", ...destinations.map(({id}) => id), "contato"]
      .map(id => document.getElementById(id))
      .filter((element): element is HTMLElement => !!element);
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const height = window.innerHeight;
      const limit = document.documentElement.scrollHeight - height;
      const ratio = limit > 0 ? Math.max(0, Math.min(1, y / limit)) : 0;
      const probe = Math.max(height * .32, (headerRef.current?.offsetHeight ?? 0) + 1);
      const current = sections.find(section => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= probe && bounds.bottom > probe;
      });
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${ratio})`;
      if (current) setActiveSection(current.id);
      setShowTop(y > height * .7);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [locale]);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = matchMedia("(min-width: 851px)");
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) closeMenu();
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.current?.focus();
      }
    };
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", onEscape);
    return () => {
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", onEscape);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>

      <header ref={headerRef} className="site-header">
        <a className="site-wordmark" href="#inicio" aria-label={text.a11y.goHome} onClick={closeMenu}>
          <Sigil size={54} /><span aria-hidden="true">r</span>
        </a>

        <nav className="site-navigation" aria-label={text.a11y.primaryNav}>
          {destinations.map((destination) => (
            <a
              className={activeSection === destination.id ? "is-active" : undefined}
              href={`#${destination.id}`}
              key={destination.id}
              aria-current={activeSection === destination.id ? "location" : undefined}
              onClick={() => setActiveSection(destination.id)}
            >
              {text.nav[destination.key]}
            </a>
          ))}
        </nav>

        <div className="site-actions">
          <button className="site-effects" type="button" onClick={toggleEffects} aria-pressed={effectsEnabled}
            aria-label={isEnglish ? (effectsEnabled ? "Pause visual effects" : "Enable visual effects") : (effectsEnabled ? "Pausar efeitos visuais" : "Ativar efeitos visuais")}>
            {effectsEnabled ? <LuPause aria-hidden /> : <LuPlay aria-hidden />}
          </button>
          <button
            className="site-language"
            type="button"
            onClick={toggleLocale}
            aria-label={isEnglish ? "Mudar para português" : "Switch to English"}
          >
            <span>{isEnglish ? "PT" : "EN"}</span>
          </button>
          <a className="site-contact" href="#contato" onClick={closeMenu}>
            {text.nav.contact}
          </a>
          <button
            ref={menuButton}
            className="site-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? text.a11y.closeMenu : text.a11y.openMenu}
          >
            {menuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
          </button>
        </div>

        <nav
          className={`site-mobile-navigation${menuOpen ? " is-open" : ""}`}
          id="mobile-navigation"
          aria-label={text.a11y.primaryNav}
          aria-hidden={!menuOpen}
        >
          {destinations.map((destination) => (
            <a
              className={activeSection === destination.id ? "is-active" : undefined}
              href={`#${destination.id}`}
              key={destination.id}
              onClick={() => {
                setActiveSection(destination.id);
                closeMenu();
              }}
              aria-current={activeSection === destination.id ? "location" : undefined}
              tabIndex={menuOpen ? 0 : -1}
            >
              {text.nav[destination.key]}
            </a>
          ))}
          <a href="#contato" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>
            {text.nav.contact}
          </a>
        </nav>
      </header>

      <button
        className={`scroll-top${showTop ? " is-visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
        aria-label={text.a11y.backToTop}
        tabIndex={showTop ? 0 : -1}
      >
        ↑
      </button>
    </>
  );
}
