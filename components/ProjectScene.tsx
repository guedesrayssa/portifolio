"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LuRotateCcw } from "react-icons/lu";
import { useLanguage } from "./LanguageProvider";

type SceneProps = { index: number; active: boolean };

const sceneNames = ["View Show", "PANorama", "FireOFF", "Data SPYce"];
const sceneDescriptions = {
  pt: ["Eventos de TVs convergem para uma análise de causa provável.", "Limites de crédito se ajustam ao risco de cada perfil.", "Brigadas percorrem rotas até os focos de incêndio.", "Dados de consumo revelam grupos e oportunidades de venda."],
  en: ["TV events converge into a probable-cause analysis.", "Credit limits adjust to each profile's risk.", "Response teams follow routes to wildfire hotspots.", "Consumption data reveals clusters and sales opportunities."],
};

function Television({ x, y, legacy = false }: { x: number; y: number; legacy?: boolean }) {
  return <g transform={`translate(${x} ${y})`} className="scene-device">
    <rect x="-33" y="-23" width="66" height="43" rx={legacy ? 9 : 3} />
    <rect x="-26" y="-17" width="45" height="29" rx={legacy ? 7 : 1} className="scene-screen" />
    <path d="m-17 30 4-10h26l4 10m-20-55-9-12m9 12 12-12" />
    <circle cx="26" cy="-9" r="2" /><circle cx="26" cy="1" r="2" />
    <path d="m-17 0 7-7 7 10 7-14 7 7" className="scene-signal" />
  </g>;
}

function Telemetry({ solved, en }: { solved: boolean; en: boolean }) {
  return <>
    <svg viewBox="0 0 600 350" className="project-diagram" fill="none" aria-hidden="true">
      <g className="scene-orbits"><circle cx="306" cy="171" r="130" /><circle cx="306" cy="171" r="100" strokeDasharray="2 8" /></g>
      <g className="scene-wires"><path d="M121 92h65q24 0 24 24v35h61M121 261h65q24 0 24-24v-46h61M121 175h150M342 171h66" /></g>
      <g className="scene-packets">{["M121 92h65q24 0 24 24v35h61", "M121 261h65q24 0 24-24v-46h61", "M121 175h150"].map((path, i) => <circle key={path} r="3" style={{ offsetPath: `path('${path}')`, animationDelay: `${i * 180}ms` }} />)}</g>
      <Television x={88} y={92} legacy /><Television x={88} y={175} /><Television x={88} y={261} legacy />
      <g className="scene-engine"><path d="m306 130 36 20v42l-36 21-36-21v-42Z" /><path d="m306 145 23 13v26l-23 13-23-13v-26Zm0 52v-26m-23-13 23 13 23-13" /><circle cx="306" cy="171" r="5" /></g>
      <g transform="translate(408 103)" className="scene-panel"><rect width="153" height="137" rx="4" /><path d="M15 32h123M15 100h123" /><circle cx="18" cy="17" r="3" className={solved ? "scene-success-fill" : "scene-alert-fill"} /><text x="28" y="21">{en ? "Playback signals" : "Sinais de reprodução"}</text><path className={solved ? "scene-draw scene-success" : "scene-alert"} d={solved ? "M14 74h18l7-9 9 13 11-18 12 9h15l8-7 9 6h34" : "M14 74h18l7-9 9 13 11-28 12 40 15-7 8-30 9 15h34"} /><text x="15" y="119">{solved ? (en ? "Hypothesis correlated" : "Hipótese correlacionada") : (en ? "Anomaly detected" : "Anomalia detectada")}</text></g>
      <text x="83" y="320" className="scene-annotation">{en ? "different devices" : "dispositivos distintos"}</text><text x="300" y="320" className="scene-annotation" textAnchor="middle">{en ? "unified telemetry" : "telemetria unificada"}</text>
    </svg>
    <p className="scene-result">{solved ? (en ? "From scattered signals to a probable cause." : "De sinais dispersos a uma causa provável.") : (en ? "An incident. Many devices. Where to look?" : "Um incidente. Muitas TVs. Por onde começar?")}</p>
  </>;
}

function Credit({ solved, en }: { solved: boolean; en: boolean }) {
  const heights = solved ? [62, 116, 82, 147, 96, 130] : [90, 90, 90, 90, 90, 90];
  return <>
    <svg viewBox="0 0 600 350" className="project-diagram" fill="none" aria-hidden="true">
      <g className="scene-orbits"><path d="M55 80h360M55 140h360M55 200h360M55 260h360" strokeDasharray="2 7" /></g>
      <path className="scene-wires" d="M55 63v197h369" />
      {heights.map((height, i) => <g key={i} className="credit-column" style={{ "--column-delay": `${i * 65}ms` } as CSSProperties}>
        <rect x={76 + i * 55} y={260 - height} width="29" height={height} rx="1" className={solved ? "credit-bar optimized" : "credit-bar"} />
        <circle cx={90 + i * 55} cy="284" r="8" className="credit-profile" /><path d={`M${76+i*55} 308q14-23 28 0`} className="scene-wires" />
      </g>)}
      <path d="M65 93h346" className="credit-ceiling" strokeDasharray="5 5" /><text x="70" y="83" className="scene-annotation">{en ? "payment capacity" : "capacidade de pagamento"}</text>
      <g transform="translate(453 99)" className="scene-panel"><path d="M0 0h100v144H0z" /><text x="50" y="31" textAnchor="middle" className="scene-equation">L*</text><path d="M15 48h70" /><text x="50" y="73" textAnchor="middle">Simplex</text><path d="m26 100 15 13 30-29" className={solved ? "scene-draw scene-success" : "scene-muted"} /><text x="50" y="169" textAnchor="middle">OR-Tools</text></g>
    </svg>
    <p className="scene-result">{solved ? (en ? "One portfolio. A limit suited to each profile." : "Uma carteira. Um limite adequado a cada perfil.") : (en ? "Equal limits. Different risk profiles." : "Limites iguais. Perfis de risco diferentes.")}</p>
  </>;
}

const resourceNodes = [[96,105],[90,241],[197,174]];
const fireNodes = [[433,90],[482,203],[385,267]];
const routes = ["M96 105C170 30 311 48 433 90", "M90 241C169 314 290 315 385 267", "M197 174C292 140 351 170 482 203"];

function Forest({ solved, en }: { solved: boolean; en: boolean }) {
  return <>
    <svg viewBox="0 0 600 350" className="project-diagram" fill="none" aria-hidden="true">
      <g className="forest-contours">{[0,1,2,3].map(i => <path key={i} d={`M${25+i*12} 340C${15+i*20} 250 280 290 300 140S490 ${20+i*16} 590 ${60+i*20}`} />)}</g>
      <g className="forest-trees">{[[165,78],[267,69],[331,205],[205,274],[389,153],[521,268],[297,298],[525,110],[130,180]].map(([x,y]) => <path key={x} d={`m${x} ${y-11}-10 18h7v8h6v-8h7Z`} />)}</g>
      <g className="scene-wires" strokeDasharray="4 6"><path d="M96 105 197 174 90 241 385 267 482 203 433 90 197 174 482 203" /></g>
      {solved ? <g className="forest-routes">{routes.map((route, i) => <g key={route}><path d={route} className="route-draw" style={{ animationDelay: `${i * 160}ms` }} /><circle r="5" className="route-traveler" style={{ offsetPath: `path('${route}')`, animationDelay: `${i * 160}ms` }} /></g>)}</g> : null}
      {resourceNodes.map(([x,y],i) => <g key={x} transform={`translate(${x} ${y})`} className="resource-node"><circle r="19" /><path d="M-8-5H5l5 7v6H-8Zm13 0v7h5M-5 8v3m11-3v3" /><text y="38" textAnchor="middle">{en ? "Base" : "Base"} {i+1}</text></g>)}
      {fireNodes.map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`} className={solved ? "fire-node contained" : "fire-node"}><circle r="23" className="fire-halo" /><path d="M0-17C2-4 14-5 12 7 9 22-14 19-13 4c0-7 6-8 7-15 1 7 4 8 6 9 2-5 0-10 0-15Z" /><circle r="30" className="fire-perimeter" strokeDasharray="3 5" /></g>)}
    </svg>
    <p className="scene-result">{solved ? (en ? "Resources allocated along minimum-cost routes." : "Recursos alocados por rotas de custo mínimo.") : (en ? "Three hotspots. Limited resources. A decision to make." : "Três focos. Recursos limitados. Uma decisão a tomar.")}</p>
  </>;
}

const clusters = Array.from({ length: 27 }, (_, i) => ({ x: 90 + ((i * 73 + 42) % 320), y: 71 + ((i * 47) % 200), group: i % 3 }));

function Prediction({ solved, en }: { solved: boolean; en: boolean }) {
  return <>
    <svg viewBox="0 0 600 350" className="project-diagram" fill="none" aria-hidden="true">
      <g className="scene-orbits"><path d="M58 63v220h362M58 228h362M58 172h362M58 116h362" /></g>
      {solved ? <g className="cluster-regions"><ellipse cx="158" cy="128" rx="58" ry="57" /><ellipse cx="320" cy="131" rx="59" ry="55" /><ellipse cx="243" cy="231" rx="65" ry="40" /></g> : null}
      {clusters.map((point,i) => <circle key={i} r="4" className={`cluster-dot cluster-${solved ? point.group : "raw"}`} style={{ "--raw-x": `${point.x}px`, "--raw-y": `${point.y}px`, "--cluster-x": `${[158,320,243][point.group] + ((i*17)%72)-36}px`, "--cluster-y": `${[128,131,231][point.group] + ((i*13)%60)-30}px` } as CSSProperties} cx={solved ? [158,320,243][point.group] + ((i*17)%72)-36 : point.x} cy={solved ? [128,131,231][point.group] + ((i*13)%60)-30 : point.y} />)}
      <text x="61" y="310" className="scene-annotation">{en ? "consumption patterns" : "padrões de consumo"}</text>
      <g transform="translate(458 95)" className="scene-panel"><path d="M0 0h102v162H0z" /><path d="M15 41h72" /><text x="51" y="25" textAnchor="middle">{en ? "Opportunity" : "Oportunidade"}</text><path className="spectacles" d="M16 71q14-7 29 0l-2 19q-18 10-25-3Zm42 0q14-7 29 0l-2 16q-7 13-25 3ZM45 73q7-6 13 0" /><path d="M18 130h9m8 0h9m8 0h9m8 0h9" className="scene-muted" /><path d={solved ? "M18 130v-15m17 15v-23m17 23v-30m17 30V94" : "M18 130v-8m17 8v-10m17 10v-5m17 5v-8"} className="prediction-bars" /><text x="51" y="187" textAnchor="middle">{solved ? "Random Forest" : "K-Means"}</text></g>
    </svg>
    <p className="scene-result">{solved ? (en ? "From patterns to product and sales opportunities." : "Dos padrões às oportunidades de produto e venda.") : (en ? "Stores, products, customers. Patterns to discover." : "Lojas, produtos, clientes. Padrões a descobrir.")}</p>
  </>;
}

export function ProjectScene({ index, active }: SceneProps) {
  const { isEnglish, locale } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [solved, setSolved] = useState(false);
  const [replay, setReplay] = useState(0);
  const [explored, setExplored] = useState(false);
  const actions = ["Correlate the signals", "Optimize the limits", "Allocate the resources", "Reveal the patterns"];
  const ptActions = ["Correlacionar sinais", "Otimizar limites", "Alocar recursos", "Revelar padrões"];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const running = active && visible;
  useEffect(() => {
    if (!running || explored) return;
    const timer = window.setTimeout(() => { setSolved(true); setExplored(true); }, 1400);
    return () => window.clearTimeout(timer);
  }, [running, explored]);
  return (
    <div ref={rootRef} className={`project-art project-scene scene-${index}${solved ? " is-solved" : ""}${running ? " is-running" : ""}`}>
      <div className="scene-masthead"><span className="scene-mark" aria-hidden="true">✧</span><span>{sceneNames[index]}</span><span className="scene-edition">{isEnglish ? "a study in motion" : "um estudo em movimento"}</span></div>
      <div className="scene-illustration" key={`${replay}-${solved}-${running}`} role="img" aria-label={sceneDescriptions[locale][index]}>
        {index === 0 ? <Telemetry solved={solved} en={isEnglish} /> : index === 1 ? <Credit solved={solved} en={isEnglish} /> : index === 2 ? <Forest solved={solved} en={isEnglish} /> : <Prediction solved={solved} en={isEnglish} />}
      </div>
      <div className="scene-console">
        <span>{isEnglish ? "Illustrative simulation" : "Simulação ilustrativa"}</span>
        <button type="button" className="scene-action" onClick={() => { setExplored(true); setSolved(value => !value); setReplay(value => value + 1); }}>
          {solved ? <><LuRotateCcw aria-hidden="true" />{isEnglish ? "Start again" : "Recomeçar"}</> : <>{isEnglish ? actions[index] : ptActions[index]}<span aria-hidden="true">↗</span></>}
        </button>
      </div>
    </div>
  );
}
