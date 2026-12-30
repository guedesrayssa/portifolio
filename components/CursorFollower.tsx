"use client";

import { useEffect, useRef } from "react";
import { useEffects } from "./MotionProvider";

const count = 13;

export function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);
  const { effectsEnabled } = useEffects();

  useEffect(() => {
    const trail = ref.current;
    if (!trail || !effectsEnabled) return;
    const media = matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    const stars = Array.from(trail.children, el=>({el:el as HTMLElement,x:0,y:0}));
    let frame = 0, tx = 0, ty = 0, last = 0, moved = 0;
    const hide = () => {
      trail.hidden = true;
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const draw = (now:number) => {
      const age = Math.max(0,now-moved);
      if(age>720) return hide();
      const ease = 1-Math.exp(-Math.min(40,now-last)/34);
      last = now;
      let x = tx, y = ty;
      stars.forEach((star,i)=>{
        star.x += (x-star.x)*ease;
        star.y += (y-star.y)*ease;
        x = star.x;
        y = star.y;
        const wave = now*.009-i*.78;
        const spread = Math.min(1,(Math.hypot(x-tx,y-ty)+age*.15)/90);
        const dx = Math.sin(wave)*(5+i)*spread;
        const dy = Math.cos(wave)*(6+i)*spread;
        const size = (i%4===0 ? 1 : .38)*(1-i*.048);
        star.el.style.transform = `translate3d(${x+dx}px,${y+dy}px,0) rotate(${wave*.55}rad) scale(${size})`;
        star.el.style.opacity = String((1-i*.045)*Math.min(1,(720-age)/420));
      });
      frame = requestAnimationFrame(draw);
    };
    const move = (e:PointerEvent) => {
      if(e.pointerType!=="mouse" || !media.matches) return hide();
      tx = e.clientX;
      ty = e.clientY;
      moved = performance.now();
      if(!frame) {
        stars.forEach(star=>{star.x=tx;star.y=ty;});
        trail.hidden = false;
        last = moved;
        draw(moved);
      }
    };
    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, [effectsEnabled]);
  return <div hidden ref={ref} className="cursor-follower" aria-hidden>
    {Array.from({length:count},(_,i)=><i key={i}/>)}
  </div>;
}
