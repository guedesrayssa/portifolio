"use client";

import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";

import { useEffects } from "./MotionProvider";
import { MementoSkull } from "./Ornaments";

const destinations = [
  { id: "sobre", key: "about" },
  { id: "habilidades", key: "skills" },
  { id: "projetos", key: "projects" },

  { id: "trajetoria", key: "experience" },
] as const;

export function GlobalAffordances() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const { locale, isEnglish, toggleLocale } = useLanguage();
  const text = copy[locale];
  const { effectsEnabled, toggleEffects } = useEffects();

  useEffect(() => {
    const update = () => setShowTop(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Written straight to the DOM: this runs on every scroll frame.
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const sections = ["inicio", ...destinations.map((destination) => destination.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = window.innerHeight * .32;
      const current = sections.find(section => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= probe && bounds.bottom > probe;
      });
      if (current) setActiveSection(current.id);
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
  }, []);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.querySelector<HTMLButtonElement>(".site-menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div className="scroll-progress-bar" ref={progressRef} />
      </div>

      <header className="site-header">
        <a className="site-wordmark" href="#inicio" aria-label={text.a11y.goHome} onClick={closeMenu}>
          <MementoSkull className="site-skull" />
          <span aria-hidden="true">Rayssa Guedes<span className="wordmark-period">.</span></span>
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
            <span aria-hidden="true">{effectsEnabled ? "◐" : "○"}</span>
          </button>
          <button
            className="site-language"
            type="button"
            onClick={toggleLocale}
            aria-label={isEnglish ? "Mudar para português" : "Switch to English"}
          >
            <span>{isEnglish ? "PT" : "EN"}</span>
          </button>
          <a className="site-contact" href="#contato">
            {text.nav.contact}
          </a>
          <button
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
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={text.a11y.backToTop}
        tabIndex={showTop ? 0 : -1}
      >
        ↑
      </button>
    </>
  );
}
