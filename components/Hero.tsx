"use client";

import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";
import { site } from "@/data/site";
import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";
import { SocialLinks } from "./SocialLinks";

export function Hero() {
  const { locale, isEnglish } = useLanguage();
  const text = copy[locale].hero;
  return (
    <section className="cover" id="inicio" aria-labelledby="hero-title">
      <div className="cover-inner">
        <div className="cover-copy">
          <h1 id="hero-title"><span>Rayssa</span> Guedes</h1>
          <p>{site.role}</p>
          <a className="work-link" href="#projetos">{text.projects}<LuArrowUpRight aria-hidden /></a>
        </div>
        <div className="specimen" aria-hidden />
      </div>
      <div className="cover-foot">
        <SocialLinks className="cover-social" />
        <a href="#sobre"><LuArrowDown aria-hidden/>{text.explore}</a>
        <span>São Paulo, {isEnglish ? "Brazil" : "Brasil"}</span>
      </div>
    </section>
  );
}
