"use client";

import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";
import { site } from "@/data/site";
import { SocialLinks } from "./SocialLinks";
import { MementoSkull } from "./Ornaments";

export function Footer() {
  const { locale } = useLanguage();
  const text = copy[locale].footer;

  return (
    <footer className="footer dark-section">

      <div className="footer-inner">
        <div className="footer-signature"><MementoSkull className="footer-skull" />{site.name}</div>

        <SocialLinks className="footer-socials" />

        <div className="footer-meta">
          <p className="footer-copy">{text.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
