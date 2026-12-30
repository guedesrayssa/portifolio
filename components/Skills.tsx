"use client";

import type { IconType } from "react-icons";
import { LuBot, LuBrainCircuit, LuBraces, LuChartScatter, LuDatabase, LuNetwork, LuSparkles, LuTrees } from "react-icons/lu";
import {
  SiAmazonapigateway,
  SiAmazondynamodb,
  SiAmazonec2,
  SiAmazonwebservices,
  SiAwslambda,
  SiCelery,
  SiD3Dotjs,
  SiExpress,
  SiMqtt,
  SiRedis,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiDatabricks,
  SiDocker,
  SiFastapi,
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
import { copy } from "@/data/translations";
import { useLanguage } from "./LanguageProvider";
import { AsciiRings } from "./AsciiRings";
import { Chapter } from "./Engraving";
import { Reveal } from "./Reveal";

const skillIcons: Record<string, IconType> = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  "D3.js": SiD3Dotjs,
  Express: SiExpress,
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
  Lambda: SiAwslambda,
  EC2: SiAmazonec2,
  "API Gateway": SiAmazonapigateway,
  "IoT Core": LuNetwork,
  "Scikit-learn": SiScikitlearn,
  "Random Forest": LuTrees,
  "K-Means": LuChartScatter,
  KNN: LuNetwork,
  DynamoDB: SiAmazondynamodb,
  Redis: SiRedis,
  Supabase: SiSupabase,
  MQTT: SiMqtt,
  Celery: SiCelery,
  n8n: SiN8N,
  Databricks: SiDatabricks,
  "Agentes de IA": LuBot,
  "AI Agents": LuBot,
  "Machine Learning": LuBrainCircuit,
  "IA Generativa": LuSparkles,
  "Generative AI": LuSparkles,
};

export function Skills() {
  const { locale } = useLanguage();
  const text = copy[locale].skills;
  const groups = skillGroups(locale);
  return (
    <section className="toolset" id="habilidades" aria-labelledby="foundations-title">
      <div className="lab">
        <div className="skills-frame">
          <Chapter index="02" title={text.title} id="foundations-title" />
          <AsciiRings />
        </div>
        <div className="disciplines">
          {groups.map((group) => (
            <Reveal key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map(item => {
                  const Icon = skillIcons[item] ?? LuBraces;
                  return <li key={item}><Icon aria-hidden />{item}</li>;
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
