import type { CSSProperties } from "react";

const turns = Array.from({ length: 7 }, (_, index) => `${index * 360 / 7}deg`);

export function BootVeil() {
  return (
    <div className="boot-veil" aria-hidden="true">
      <div className="boot-bloom-lockup">
        <svg className="boot-bloom" viewBox="0 0 200 200" fill="none">
          {turns.map((turn, index) => (
            <g className="boot-bloom-petal" key={index} style={{ "--petal-turn": turn } as CSSProperties}>
              <path d="M100 97C71 69 65 36 100 15c35 21 29 54 0 82Z" />
              <path d="M100 93V22" className="boot-bloom-vein" />
            </g>
          ))}
          <circle cx="100" cy="100" r="10" className="boot-bloom-core" />
          <circle cx="100" cy="100" r="2" fill="#d4d4d4" />
        </svg>
        <span className="boot-bloom-name">Rayssa Guedes França</span>
      </div>
    </div>
  );
}
