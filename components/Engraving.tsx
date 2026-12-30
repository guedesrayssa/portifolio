export function Sigil({ size = 106, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg className="sigil" width={size} height={size * 104 / 196} viewBox="-98 -52 196 104" fill={color} aria-hidden>
      {[-1,1].map(side => <g key={side} transform={`scale(${side} 1)`}>
        <path d="M0-51 Q0-5 34-16 L80-41 Q40-16 41-10 Q64-14 97-32 Q67-11 33-3 Q58-3 74 13 Q54 1 40 2 L61 32 Q34 6 18 8 Q6 9 0 51Z"/>
        <path d="M2-12 Q21-35 52-33 Q19-29 10-10 M3 23 Q18-9 43 35 Q20 5 3 29"/>
      </g>)}
    </svg>
  );
}

export function Chapter({index, title, id}: {index:string; title:string; id:string}) {
  return <header className="chapter">
    <span aria-hidden>[ {index} / 05 ]</span><h2 id={id}>{title}</h2>
    {id === "projects-title" ? <span className="glass-folder" aria-hidden /> : <Sigil/>}
  </header>;
}
