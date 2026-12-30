"use client";

import { education } from "@/data/education";
import { experiences } from "@/data/experiences";
import { copy, educationEn, experiencesEn } from "@/data/translations";
import { Chapter } from "./Engraving";
import { Reveal } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export function Trajectory() {
  const { locale, isEnglish } = useLanguage();
  const text = copy[locale].trajectory;
  const entries = isEnglish ? experiencesEn : experiences;
  const studies = isEnglish ? educationEn : education;
  return (
    <section className="path" id="trajetoria" aria-labelledby="path-title">
      <Chapter index="04" title={isEnglish ? "My path" : "Trajetória"} id="path-title"/>
      {[
        {title:text.title, rows:entries.map(e=>({...e, name:e.company, role:e.title, note:""}))},
        {title:text.educationTitle, rows:studies.map(e=>({...e, name:e.degree, role:e.institution}))}
      ].map(({title,rows})=>(
        <div className="history" key={title}>
          <div className="history-index">
            <h3>{title}</h3>
          </div>
          <ol>
            {rows.map(row => (
              <li key={row.name}>
                <Reveal>
                  <span>{row.period}{row.note && <> · {row.note}</>}</span>
                  <h4>{row.name}</h4>
                  <strong>{row.role}</strong>
                  {row.bullets.map(line=><p key={line}>{line}</p>)}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
