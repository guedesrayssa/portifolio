"use client";

import { useEffect, useRef } from "react";
import { useEffects } from "./MotionProvider";

export function ClickGlitch() {
  const ref = useRef<HTMLDivElement>(null);
  const { effectsEnabled } = useEffects();

  useEffect(() => {
    const burst = ref.current;
    if (!burst || !effectsEnabled) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lastClick = -Infinity;
    const stop = () => burst.getAnimations({ subtree: true }).forEach(effect => effect.cancel());
    const onClick = (event: MouseEvent) => {
      // Ignore synthesized keyboard clicks and throttle double taps.
      if (!event.detail || reduced.matches || event.timeStamp - lastClick < 350) return;
      lastClick = event.timeStamp;
      burst.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      for (const [index, strip] of Array.from(burst.children).entries()) {
        const direction = index % 2 ? 1 : -1;
        strip.animate([
          { transform: "scaleX(.2)", opacity: 0 },
          { transform: `translateX(${direction * 9}px) scaleX(1)`, opacity: .8, offset: .18 },
          { transform: `translateX(${-direction * 6}px) scaleX(.65)`, opacity: .55, offset: .48 },
          { transform: `translateX(${direction * 34}px) scaleX(.1)`, opacity: 0 },
        ], { duration: 220, delay: index * 9, easing: "steps(10)" });
      }
    };
    document.addEventListener("click", onClick, true);
    reduced.addEventListener("change", stop);
    return () => {
      document.removeEventListener("click", onClick, true);
      reduced.removeEventListener("change", stop);
      stop();
    };
  }, [effectsEnabled]);

  return (
    <div ref={ref} className="click-glitch" aria-hidden>
      <i /><i /><i /><i /><i />
    </div>
  );
}
