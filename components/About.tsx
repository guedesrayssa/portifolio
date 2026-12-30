"use client";

import Image from "next/image";
import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";
import { Chapter } from "./Engraving";

export function About() {
  const { locale } = useLanguage();
  const text = copy[locale].about;
  return (
    <section className="profile" id="sobre" aria-labelledby="about-title">
      <Chapter index="01" title={text.title} id="about-title" />
      <div className="portrait-spread">
        <figure>

          <div className="portrait">
            <Image src="/rayssa.webp" alt={text.portraitAlt} fill sizes="(max-width: 760px) 74vw, 34vw" />
          </div>
          <figcaption>{text.portraitCaptionName}<span>{text.location}</span></figcaption>
        </figure>
        <Reveal className="bio">
          <p>{text.lead}</p>
          <p>{text.bodyPrimary}</p>
          <p>{text.bodySecondary}</p>
          <div className="signature" aria-hidden />
        </Reveal>
      </div>
    </section>
  );
}
