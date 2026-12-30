"use client";

import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuRotateCcw, LuFlame, LuTruck } from "react-icons/lu";
import type { Project } from "@/types/portfolio";
import { useEffects } from "./MotionProvider";
import { useLanguage } from "./LanguageProvider";

const stories = {
  playback: [
    ["Falhas por minuto", "Playback errors per minute"],
    ["Pico de falhas às 14h06", "Error spike at 14:06"],
    ["Hipótese para revisão", "Hypothesis for review"],
  ],
  limits: [
    ["Limites iguais para 4 perfis", "Equal limits for 4 profiles"],
    ["Análise de risco", "Risk assessment"],
    ["Crédito redistribuído", "Credit reallocated"],
  ],
  dispatch: [
    ["3 focos de incêndio", "3 active wildfires"],
    ["Calculando rotas", "Finding routes"],
    ["3 equipes a caminho", "3 crews dispatched"],
  ],
  demand: [
    ["Compras por região", "Purchases by region"],
    ["Demanda estimada", "Estimated demand"],
    ["Onde abrir uma loja?", "Where to open a store?"],
  ],
} as const;

type Frame = { step: number; en: boolean };

function Playback({ step, en }: Frame) {
  const values = [3,5,3,7,5,4,32,25,24,18,11,6,4];
  return <>
    <div className="reading"><b>{step ? 32 : 4}</b> {en ? "errors / min" : "falhas / min"}</div>
    <svg viewBox="0 0 480 132" aria-hidden>
      {[22,72,122].map(y=><path key={y} d={`M0 ${y}h480`} stroke="#424242" strokeDasharray="3 4"/>)}
      {values.map((v,i)=><rect key={i} x={i*37+4} width="28" y={122-v*3.5} height={v*3.5} fill={i===6?"white":"#999"} style={{opacity:i<6||step?1:0, transitionDelay:i*35+"ms"}}/>)}
    </svg>
    <div className="axis"><span>14:00</span><span>14:06</span><span>14:12</span></div>
    <p>{step===2 ? en?"Possible cause: CDN timeout":"Possível causa: timeout na CDN" : step ? en?"28 of 32 errors on one CDN":"28 de 32 falhas na mesma CDN" : en?"Monitoring TV playback":"Monitorando a reprodução nas TVs"}</p>
  </>;
}

function Limits({ step, en }: Frame) {
  return <>
    <div className="reading"><b>R$ 8.000</b> {en?"available":"disponíveis"}</div>
    {[3200,2400,1600,800].map((limit,i)=>{
      const value=step===2?limit:2000;
      const risk=en?["Low","Low","Medium","High"]:["Baixo","Baixo","Médio","Alto"];
      return <div key={i} className="limit-row">
        <span>{step?risk[i]:"ABCD"[i]}</span>
        <div><i style={{width:value/32+"%"}}/></div>
        <span>{value.toLocaleString(en?"en-US":"pt-BR")}</span>
      </div>;
    })}
    <p>{step ? en?"Risk by profile · limits in BRL":"Risco por perfil · limites em reais" : en?"Initial allocation · BRL":"Distribuição inicial · R$"}</p>
  </>;
}

const routes = ["M40 56 L116 34 174 68 240 44 354 42","M94 132 L174 68 236 110 332 89 427 118","M42 196 L115 167 177 195 245 157 313 185"];
function Dispatch({step,en}: Frame) {
  return <>
    <svg viewBox="0 0 480 230" aria-hidden className="dispatch">
      {Array.from({length:22},(_,i)=><path key={i} d={`M-12 ${i*15-72} Q125 ${i*9+62} 237 ${i*13} T510 ${i*13-32}`} stroke="#292929" fill="none"/>)}
      <path d="M40 56 94 132 42 196M116 34 115 167 236 110 245 157 332 89 354 42 427 118 313 185M174 68 177 195" stroke="#666" strokeDasharray="4 5" fill="none"/>
      {routes.map((d,i)=><g key={d}>
        <path d={d} fill="none" stroke={step?"#eee":"#777"} strokeWidth={step?2:1} strokeDasharray={step===1?"7 4":"none"}/>
        <LuFlame x={[337,410,296][i]} y={[25,101,168][i]} size={34} fill="#444"/>
        <g className={step===2?"dispatched":"crew"} style={{offsetPath:`path('${d}')`,offsetRotate:"0deg"}}>
          <rect x="-20" y="-16" width="40" height="32" rx="5" fill="white"/>
          <LuTruck x="-13" y="-13" size={26} color="#111"/>
        </g>
      </g>)}
    </svg>
    <p>{step===2?en?"Arrival in 8, 11 and 14 min":"Chegadas em 8, 11 e 14 min":en?"3 trucks available":"3 caminhões disponíveis"}</p>
  </>;
}

function Demand({step,en}: Frame) {
  const regions=en?["North","South","East"]:["Norte","Sul","Leste"];
  return <>
    <div className="reading"><b>{step ? "86%" : "1.200"}</b> {step ? en?"top score":"maior índice":en?"purchases":"compras"}</div>
    <div className="regions">{regions.map((name,i)=><div key={i} className={step===2&&i!==1?"muted":""}>
      <span>{step?[62,86,45][i]+"%":[480,410,310][i]}</span>
      <div><i style={{height:(step?[62,86,45]:[96,82,62])[i]+"%"}}/></div>
      {name}
    </div>)}</div>
    <p>{step===2?en?"South leads in projected demand":"Sul lidera em demanda prevista":step?en?"Comparing similar stores":"Comparando lojas semelhantes":en?"Purchase history":"Histórico de compras"}</p>
  </>;
}

const views = { playback: Playback, limits: Limits, dispatch: Dispatch, demand: Demand };

export function ProjectScene({ scene }: { scene: Project["scene"] }) {
  const { isEnglish: en } = useLanguage();
  const { effectsEnabled } = useEffects();
  const ref = useRef<HTMLDivElement>(null);
  const [step,setStep] = useState(0);
  const [visible,setVisible] = useState(false);
  useEffect(()=>{
    const root = ref.current;
    if(!root) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = false;
    const sync = ()=>setVisible(onscreen && !media.matches && !document.hidden);
    const observer = new IntersectionObserver(([entry])=>{
      onscreen = entry.intersectionRatio >= .4;
      sync();
    },{threshold:[0,.4]});
    observer.observe(root);
    media.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      observer.disconnect();
      media.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
    };
  },[]);
  const running=visible && effectsEnabled;
  useEffect(()=>{
    if(!running) return;
    const timer=setTimeout(()=>setStep((step+1)%3),step===2?5200:2800);
    return ()=>clearTimeout(timer);
  },[running,step]);
  const View=views[scene];
  return <div className={`project-scene ${running?"is-running":""}`} ref={ref}>
    <div className="scene-masthead">
      <span>{en?"Simulation":"Simulação"}</span>
      <span>0{step+1} / 03</span>
    </div>
    <div className="preview-body">
      <h4>{stories[scene][step][en?1:0]}</h4>
      <View step={step} en={en}/>
    </div>
    <div className="scene-console">
      <span>{en?"Sample data":"Dados ilustrativos"}</span>
      <button type="button" className="scene-action" onClick={()=>setStep(s=>(s+1)%3)}>
        {step===2?<><LuRotateCcw/>{en?"Replay":"Repetir"}</>:<>{en?"Next":"Avançar"}<LuArrowRight/></>}
      </button>
    </div>
  </div>;
}
