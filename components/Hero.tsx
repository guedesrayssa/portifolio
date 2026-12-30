"use client";

import { site } from "@/data/site";
import { copy } from "@/data/translations";
import { AsciiFilm } from "./AsciiFilm";
import { useLanguage } from "./LanguageProvider";
import { SocialLinks } from "./SocialLinks";

const title = ["Rayssa Guedes", "França"] as const;

export function Hero() {
  const { locale, isEnglish } = useLanguage();
  const text = copy[locale];

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-shell">
        <div className="hero-lede">
          <h1 id="hero-title" className="hero-display" aria-label={site.name}>
            {title.map((line, lineIndex) => (
              <span className={`hero-display-line line-${lineIndex + 1}`} key={line} aria-hidden="true">
                {line.split("").map((letter, index) => (
                  <span
                    className="hero-letter"
                    key={`${letter}-${index}`}
                    style={{ animationDelay: `${420 + lineIndex * 220 + index * 42}ms` }}
                  >
                    {letter === " " ? "\u00a0" : letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <div className="hero-meta">
            <p className="hero-role">{site.role}</p>
            <p className="hero-description">{isEnglish ? "I build software and AI systems that connect data, models and interfaces to solve real problems." : "Construo sistemas de software e IA que conectam dados, modelos e interfaces para resolver problemas reais."}</p>
            <span className="hero-rule" aria-hidden="true" />
            <SocialLinks className="hero-socials" />
            <div className="hero-invitations">
              <a className="hero-cta" href="#projetos">{text.hero.projects}<span aria-hidden="true">↘</span></a>
            </div>
          </div>
        </div>

        <div className="hero-figure">
          <AsciiFilm />
        </div>
      </div>

      <a className="descend" href="#sobre">
        <span>{text.hero.explore}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}
