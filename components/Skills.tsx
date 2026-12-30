"use client";

import type { IconType } from "react-icons";
import { LuBot, LuBrainCircuit, LuBraces, LuDatabase, LuSparkles } from "react-icons/lu";
import {
  SiAmazonwebservices,
  SiDatabricks,
  SiDocker,
  SiFastapi,
  SiGithub,
  SiJavascript,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";

import { skillGroups } from "@/data/skills";
import { copy, skillGroupsEn } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";
import { FoundationEmblem, LaurelFlourish } from "./Ornaments";
import { PillarColumn } from "./PillarColumn";
import { Reveal } from "./Reveal";
import { SectionIndex } from "./SectionIndex";

const skillIcons: Record<string, IconType> = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Java: SiOpenjdk,
  "Node.js": SiNodedotjs,
  "Spring Boot": SiSpringboot,
  FastAPI: SiFastapi,
  "APIs REST": LuBraces,
  "REST APIs": LuBraces,
  SQL: LuDatabase,
  PostgreSQL: SiPostgresql,
  AWS: SiAmazonwebservices,
  Docker: SiDocker,
  "Git/GitHub": SiGithub,
  n8n: SiN8N,
  Databricks: SiDatabricks,
  "Agentes de IA": LuBot,
  "AI Agents": LuBot,
  "Machine Learning": LuBrainCircuit,
  "IA Generativa": LuSparkles,
  "Generative AI": LuSparkles,
};

export function Skills() {
  const { locale, isEnglish } = useLanguage();
  const text = copy[locale].skills;
  const groups = isEnglish ? skillGroupsEn : skillGroups;
  return (
    <section
      className="foundations dark-section"
      id="habilidades"
      aria-labelledby="foundations-title"
    >
      <div className="foundations-spot" aria-hidden="true" />
      <div className="wide-container foundations-inner">
        <Reveal className="editorial-heading editorial-heading-light foundations-heading">
          <SectionIndex numeral="II" tone="dark" />
          <span className="foundations-emblem-drift">
            <FoundationEmblem className="foundations-emblem" />
          </span>
          <h2 id="foundations-title">{text.title}</h2>

          <span className="heading-rule" aria-hidden="true" />
          <LaurelFlourish className="laurel-flourish laurel-flourish-light" />
        </Reveal>

        <div className="pillar-grid">
          {groups.map((group, groupIndex) => (
            <PillarColumn
              key={group.title}
              order={groupIndex}
              subtitle={group.subtitle}
              title={group.title}
              items={group.items}
              iconFor={(item) => skillIcons[item] ?? LuBraces}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
