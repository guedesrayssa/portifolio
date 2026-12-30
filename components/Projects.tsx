"use client";

import { Chapter } from "./Engraving";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import { copy } from "@/data/translations";
import type { Project } from "@/types/portfolio";
import { useLanguage } from "./LanguageProvider";
import { ProjectScene } from "./ProjectScene";
import { TagList } from "./TagList";

function ProjectPage({ project, index }: { project: Project; index: number }) {
  const { locale } = useLanguage();
  const label = locale === "pt" ? "Código e detalhes" : "Code & details";

  return (
    <article className="folio-page" id={`obra-${index}`} aria-labelledby={`obra-title-${index}`}>
      <ProjectScene scene={project.scene} />
      <div className="folio-copy">
        <div className="folio-client">
          <b aria-hidden>0{index + 1}</b>
          <span>{project.client}</span>
          <time>{project.period[locale]}</time>
        </div>
        <h3 id={`obra-title-${index}`}>{project.name}</h3>
        <p className="folio-subtitle">{project.title[locale]}</p>
        <p className="folio-description">{project.description[locale]}</p>
        <TagList tags={project.tags} />
        <a
          className="folio-code"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} · ${project.name} · GitHub`}
        >
          <SiGithub aria-hidden="true" />
          {label}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function Projects() {
  const { locale } = useLanguage();
  return (
    <section className="archive" id="projetos" aria-labelledby="projects-title">
      <Chapter index="03" title={copy[locale].projects.title} id="projects-title"/>
      {projects.map((project, index) => (
        <ProjectPage key={project.scene} project={project} index={index} />
      ))}
    </section>
  );
}
