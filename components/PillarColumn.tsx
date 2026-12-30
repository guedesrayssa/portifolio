"use client";

import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { PillarBase, PillarCap } from "./Ornaments";

type PillarColumnProps = {
  subtitle: string;
  title: string;
  items: readonly string[];
  /* Posição na fileira: atrasa a montagem de uma coluna para a outra. */
  order: number;
  iconFor: (item: string) => IconType;
};

/* A coluna é erguida em três tempos — a base assenta, o fuste cresce do chão e o
   capitel desce por último. A animação é CSS: o componente só arma o estado
   inicial e marca a entrada em cena, então uma falha de script deixa a coluna
   inteira visível em vez de escondida. */
export function PillarColumn({ subtitle, title, items, order, iconFor }: PillarColumnProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [raised, setRaised] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Armar depois do primeiro quadro: o HTML servido já vem visível.
    const frame = window.requestAnimationFrame(() => setArmed(true));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setRaised(true);
        observer.disconnect();
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    // Rede de segurança: se o observador não disparar, a coluna sobe de todo modo.
    const timer = window.setTimeout(() => setRaised(true), 2500);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const state = `${armed ? " is-armed" : ""}${raised ? " is-raised" : ""}`;

  return (
    <div
      className={`pillar-column${state}`}
      ref={ref}
      style={{ ["--order" as string]: order }}
    >
      <article className="pillar-card">
        <div className="pillar-piece pillar-piece-cap">
          <PillarCap className="pillar-cap" />
        </div>

        <div className="pillar-shaft">
          {/* Reflexo que sobe pelo fuste quando a coluna recebe o cursor. */}
          <span className="pillar-gleam" aria-hidden="true" />
          <p className="pillar-subtitle">{subtitle}</p>
          <h3>{title}</h3>
          <ul>
            {items.map((item, index) => {
              const SkillIcon = iconFor(item);
              return (
                <li key={item} style={{ ["--item-index" as string]: index }}>
                  <SkillIcon className="skill-icon" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pillar-piece pillar-piece-base">
          <PillarBase className="pillar-base" />
        </div>
      </article>
    </div>
  );
}
