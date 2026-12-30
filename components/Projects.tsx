"use client";

import { Chapter } from "./Engraving";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import { copy, projectsEn } from "@/data/translations";
import type { Project } from "@/types/portfolio";
import { useLanguage } from "./LanguageProvider";
import { ProjectScene } from "./ProjectScene";
import { TagList } from "./TagList";

const names = ["View Show", "PANorama", "FireOFF", "Data SPYce"];
const summaries = {
  pt: [
    "Quando vários aparelhos registram falhas de reprodução, o sistema cruza os sinais e sugere o que pode ter causado a interrupção.",
    "O modelo distribui o crédito disponível entre clientes de acordo com o risco e a capacidade de pagamento de cada um.",
    "Com vários focos de incêndio ativos, o sistema calcula para onde enviar cada equipe, caminhão e aeronave.",
    "O modelo identifica padrões nas compras e compara regiões para indicar onde uma nova loja pode ter demanda.",
  ],
  en: [
    "When devices report playback failures, the system connects the signals and suggests what may have caused the interruption.",
    "The model distributes available credit across customers based on individual risk and ability to repay.",
    "When several fires break out at once, the system calculates where to send each crew, truck and aircraft.",
    "The model compares shopping patterns across regions to identify demand for a new store.",
  ],
};

function ProjectPage({ project, index }: { project: Project; index: number }) {
  const { locale } = useLanguage();
  return (
    <article className="folio-page" id={`obra-${index}`} aria-labelledby={`obra-title-${index}`}>
      <ProjectScene index={index} />
      <div className="folio-copy">
        <div className="folio-client"><b aria-hidden>0{index+1}</b><span>{project.client}</span><time>{project.period}</time></div>
        <h3 id={`obra-title-${index}`}>{names[index]}</h3>
        <p className="folio-subtitle">{project.title}</p>
        <p className="folio-description">{summaries[locale][index]}</p>
        <TagList tags={project.tags} />
        <a className="folio-code" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${locale === "pt" ? "Código e detalhes" : "Code & details"} · ${names[index]} · GitHub`}><SiGithub aria-hidden="true" />{locale === "pt" ? "Código e detalhes" : "Code & details"}<span aria-hidden="true">↗</span></a>

      </div>
    </article>
  );
}

export function Projects() {
  const { locale, isEnglish } = useLanguage();
  const entries = isEnglish ? projectsEn : projects;
  return (
    <section className="archive" id="projetos" aria-labelledby="projects-title">
      <Chapter index="03" title={copy[locale].projects.title} id="projects-title"/>
      {entries.map((project,index) => (
        <ProjectPage key={names[index]} project={project} index={index} />
      ))}
    </section>
  );
}

