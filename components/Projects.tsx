"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { SiGithub } from "react-icons/si";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { copy, projectsEn } from "@/data/translations";
import type { Project } from "@/types/portfolio";
import { useLanguage } from "./LanguageProvider";
import { useEffects } from "./MotionProvider";
import { ProjectScene } from "./ProjectScene";
import { TagList } from "./TagList";
import { LibraryShelf, LaurelFlourish } from "./Ornaments";

const names = ["View Show", "PANorama", "FireOFF", "Data SPYce"];
const summaries = {
  pt: [
    "Observabilidade do Globoplay com detecção de anomalias, previsão e hipóteses de IA apoiadas em evidências.",
    "Otimização de limites de crédito com Simplex, equilibrando rentabilidade, risco e capacidade de pagamento.",
    "Alocação de brigadas, caminhões e aeronaves para incêndios florestais por algoritmos de fluxo de custo mínimo.",
    "Modelos preditivos e agrupamento de dados para identificar padrões de consumo e oportunidades de produtos.",
  ],
  en: [
    "Globoplay observability with anomaly detection, forecasting and evidence-based AI hypotheses.",
    "Credit limit optimization with Simplex, balancing profitability, risk and payment capacity.",
    "Allocating teams, trucks and aircraft to wildfires with minimum-cost flow algorithms.",
    "Predictive models and data clustering that reveal consumption patterns and product opportunities.",
  ],
};
const STRIPS = 22;
const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

function ProjectPage({ project, index, active, register }: { project: Project; index: number; active: boolean; register: (node: HTMLElement | null) => void }) {
  const { locale } = useLanguage();
  return (
    <article className="folio-page" ref={register} id={`obra-${index}`} inert={!active} aria-hidden={!active} aria-labelledby={`obra-title-${index}`}>
      <div className="folio-demonstration"><ProjectScene index={index} active={active} /></div>
      <div className="folio-copy">
        <div className="folio-client"><span>{project.client}</span><time>{project.period}</time></div>
        <h3 id={`obra-title-${index}`}>{names[index]}</h3>
        <p className="folio-subtitle">{project.title}</p>
        <p className="folio-description">{summaries[locale][index]}</p>
        <TagList tags={project.tags} />
        <a className="folio-code" href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${copy[locale].projects.githubLabel}: ${names[index]}`}><SiGithub aria-hidden="true" />{locale === "pt" ? "Código e detalhes" : "Code & details"}<span aria-hidden="true">↗</span></a>
        <span className="folio-page-number" aria-hidden="true">{index + 1} / 4</span>
      </div>
    </article>
  );
}

export function Projects() {
  const { locale, isEnglish } = useLanguage();
  const { effectsEnabled } = useEffects();
  const entries = isEnglish ? projectsEn : projects;
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const curlRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const [pinned, setPinned] = useState(false);
  const [reading, setReading] = useState({ page: 0, covered: true, turning: false });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Width is deliberately unrestricted: small desktop panels and phones still
    // get a scroll-driven book. Very short landscape windows use the readable list.
    const short = window.matchMedia("(max-height: 559px)");
    const update = () => setPinned(!reduced.matches && !short.matches && effectsEnabled);
    update();
    reduced.addEventListener("change", update);
    short.addEventListener("change", update);
    return () => { reduced.removeEventListener("change", update); short.removeEventListener("change", update); };
  }, [effectsEnabled]);

  useEffect(() => {
    const pin = pinRef.current;
    const book = frameRef.current;
    const curl = curlRef.current;
    const cover = coverRef.current;
    const shadow = shadowRef.current;
    if (!pinned || !pin || !book || !curl || !cover || !shadow) return;
    let frame = 0;
    let previousTime = 0;
    let shown = 0;
    let target = 0;
    let renderedPage = -1;
    let stateKey = "";
    let dirty = true;
    let joints: HTMLDivElement[] = [];

    const makePaper = (index: number) => {
      const source = pageRefs.current[index];
      if (!source) return;
      curl.replaceChildren();
      joints = [];
      const width = book.clientWidth;
      const height = book.clientHeight;
      const stripWidth = width / STRIPS;
      let parent: HTMLElement = curl;
      for (let i = 0; i < STRIPS; i++) {
        const joint = document.createElement("div");
        joint.className = "paper-joint";
        joint.style.width = `${stripWidth}px`;
        joint.style.left = i === 0 ? "0px" : `${stripWidth}px`;
        const front = document.createElement("div");
        front.className = "paper-front";
        front.style.width = `${stripWidth + 1}px`;
        const copy = source.cloneNode(true) as HTMLElement;
        copy.removeAttribute("id");
        copy.removeAttribute("aria-labelledby");
        copy.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
        copy.inert = true;
        copy.style.width = `${width}px`;
        copy.style.height = `${height}px`;
        copy.style.position = "absolute";
        copy.style.left = `${-i * stripWidth}px`;
        copy.style.top = "0";
        const shade = document.createElement("div");
        shade.className = "paper-shading";
        front.append(copy, shade);
        const back = document.createElement("div");
        back.className = "paper-back";
        back.style.width = `${stripWidth + 1}px`;
        joint.append(front, back);
        parent.append(joint);
        parent = joint;
        joints.push(joint);
      }
      renderedPage = index;
      dirty = false;
    };

    const draw = (time: number) => {
      const dt = previousTime ? Math.min(time - previousTime, 40) : 16.7;
      previousTime = time;
      shown += (target - shown) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - shown) < .00008) shown = target;
      const opening = clamp(shown / .12);
      cover.style.transform = `rotateY(${-opening * 180}deg)`;
      cover.style.visibility = opening >= 1 ? "hidden" : "visible";
      const cursor = clamp((shown - .12) / .88) * 4;
      const page = Math.min(3, Math.floor(cursor));
      const local = cursor - page;
      const turn = page < 3 ? clamp((local - .58) / .42) : 0;
      const turning = turn > .001 && turn < .999;
      const visiblePage = turn > .001 ? page + 1 : page;
      book.style.setProperty("--paper-progress", String(turn));
      book.dataset.page = String(visiblePage);
      book.dataset.turning = String(turning);
      const key = `${visiblePage}-${opening < .98}-${turning}`;
      if (key !== stateKey) {
        stateKey = key;
        setReading({ page: visiblePage, covered: opening < .98, turning });
      }
      if (turning) {
        if (renderedPage !== page || dirty) makePaper(page);
        curl.style.visibility = "visible";
        const bend = Math.sin(turn * Math.PI);
        curl.style.transform = `translateZ(${bend * 24}px) rotateY(${-180 * turn + bend * 42}deg)`;
        joints.forEach((joint, i) => {
          joint.style.transform = `rotateY(${-bend * (1.6 + (i / STRIPS) * 3.5)}deg)`;
          joint.style.setProperty("--paper-shade", String(bend * (.018 + i / STRIPS * .07)));
        });
        shadow.style.opacity = String(bend * .28);
        shadow.style.transform = `scaleX(${Math.max(.08, Math.cos(turn * Math.PI / 2))})`;
      } else {
        curl.style.visibility = "hidden";
        shadow.style.opacity = "0";
      }
      if (shown !== target) frame = requestAnimationFrame(draw);
      else { frame = 0; previousTime = 0; }
    };
    const update = () => {
      const travel = Math.max(1, pin.offsetHeight - window.innerHeight);
      target = clamp(-pin.getBoundingClientRect().top / travel);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => { dirty = true; update(); });
    resize.observe(book);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      curl.replaceChildren();
    };
  }, [pinned, locale]);

  const goTo = useCallback((index: number) => {
    const pin = pinRef.current;
    if (!pin) return;
    const fraction = .12 + (.88 * (clamp(index, 0, 3) + .22)) / 4;
    window.scrollTo({ top: pin.getBoundingClientRect().top + window.scrollY + (pin.offsetHeight - window.innerHeight) * fraction, behavior: "smooth" });
  }, []);

  return (
    <section className="projects folio-section dark-section" id="projetos" aria-labelledby="projects-title">
      <div className={`folio-scroll${pinned ? " is-pinned" : ""}`} ref={pinRef}>
        <div className="folio-stage">
          <div className="folio-heading">
            <div className="folio-heading-title"><LibraryShelf className="folio-library" /><h2 id="projects-title">{copy[locale].projects.title}</h2></div>
            <p>{pinned ? (isEnglish ? "Scroll down to turn the pages" : "Role para baixo para virar as páginas") : (isEnglish ? "Selected projects" : "Projetos selecionados")}</p>
          </div>
          <div className={`folio-frame${pinned ? " is-bound" : ""}`} ref={frameRef}>
            <div className="folio-live-pages">
              {entries.map((project, index) => (
                <div className={`folio-live-sheet${!pinned || index === reading.page ? " is-current" : ""}`} key={names[index]}>
                  <ProjectPage project={project} index={index} active={!pinned || (index === reading.page && !reading.covered && !reading.turning)} register={node => { pageRefs.current[index] = node; }} />
                </div>
              ))}
            </div>
            {pinned ? <>
              <div className="folio-cast-shadow" ref={shadowRef} aria-hidden="true" />
              <div className="paper-turn" ref={curlRef} aria-hidden="true" inert />
              <div className="folio-cover" ref={coverRef} aria-hidden="true"><div className="folio-cover-front"><span>Rayssa Guedes França</span><LibraryShelf /><p>{isEnglish ? "Selected Works" : "Obras escolhidas"}</p><LaurelFlourish className="folio-cover-laurel" /><i>MMXXVI</i></div><div className="folio-cover-back" /></div>
            </> : null}
          </div>
          {pinned ? <div className="folio-controls">
            <div className="folio-arrows"><button type="button" onClick={() => goTo(reading.page - 1)} disabled={reading.page === 0 && !reading.covered} aria-label={isEnglish ? "Previous project" : "Projeto anterior"}><LuChevronLeft aria-hidden="true" /></button><button type="button" onClick={() => goTo(reading.covered ? 0 : reading.page + 1)} disabled={reading.page === 3} aria-label={reading.covered ? (isEnglish ? "Open the book" : "Abrir o livro") : (isEnglish ? "Next project" : "Próximo projeto")}><LuChevronRight aria-hidden="true" /></button></div>
            <p aria-live="polite">{reading.covered ? (isEnglish ? "The cover" : "Capa") : `${String(reading.page + 1).padStart(2, "0")} / 04`}</p>
            <a href={site.github} target="_blank" rel="noopener noreferrer"><SiGithub aria-hidden="true" /><span>GitHub</span></a>
          </div> : null}
          {pinned ? <nav className="folio-index" aria-label={isEnglish ? "Project index" : "Índice dos projetos"}>
            <p>{isEnglish ? "Index of works" : "Índice de obras"}</p>
            <ol>{names.map((name, index) => <li key={name}>
              <button type="button" onClick={() => goTo(index)} aria-current={!reading.covered && reading.page === index ? "page" : undefined}>
                <span className="folio-index-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="folio-index-name">{name}</span>
              </button>
            </li>)}</ol>
          </nav> : null}
        </div>
      </div>
    </section>
  );
}
