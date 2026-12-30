"use client";

import { useEffect, useRef } from "react";
import { BatGlyph } from "./BatGlyph";
import { useEffects } from "./MotionProvider";

const POOL_SIZE = 48;
const BATS_PER_CLICK = 8;

export function BatCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const flockRef = useRef<HTMLDivElement>(null);
  const { effectsEnabled } = useEffects();

  useEffect(() => {
    const root = rootRef.current;
    const pointer = pointerRef.current;
    const flock = flockRef.current;
    if (!root || !pointer || !flock || !effectsEnabled) return;
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pool = Array.from(flock.children) as HTMLDivElement[];
    const animations = new Set<Animation>();
    let next = 0;
    let frame = 0;
    let previousTime = 0;
    let arrived = true;
    let initialized = false;
    const target = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };

    const follow = (time: number) => {
      const delta = previousTime ? Math.min(time - previousTime, 40) : 16.7;
      previousTime = time;
      const dx = target.x - position.x;
      const dy = target.y - position.y;
      const distance = Math.hypot(dx, dy);
      const response = 1 - Math.exp(-delta / 125);
      position.x += dx * response;
      position.y += dy * response;
      const bank = Math.max(-22, Math.min(22, dx * .07 + dy * .035));
      pointer.style.transform = `translate3d(${position.x - 15}px, ${position.y - 10}px, 0) rotate(${bank}deg)`;
      if (distance > .7) {
        root.dataset.flying = "true";
        frame = requestAnimationFrame(follow);
      } else {
        arrived = true;
        previousTime = 0;
        root.dataset.flying = "false";
        pointer.style.transform = `translate3d(${target.x - 15}px, ${target.y - 10}px, 0)`;
      }
    };

    const hide = () => {
      root.dataset.ready = "false";
      root.dataset.flying = "false";
      cancelAnimationFrame(frame);
      arrived = true;
      initialized = false;
      previousTime = 0;
      document.documentElement.classList.remove("has-bat-cursor");
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || reduce.matches) return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (!initialized) {
        position.x = target.x - 65;
        position.y = target.y + 35;
        initialized = true;
      }
      root.style.setProperty("--target-x", `${target.x}px`);
      root.style.setProperty("--target-y", `${target.y}px`);
      if (arrived) {
        arrived = false;
        frame = requestAnimationFrame(follow);
      }
      root.dataset.ready = "true";
      root.dataset.interactive = (event.target as Element)?.closest("a,button,input,textarea,select,summary") ? "true" : "false";
      document.documentElement.classList.add("has-bat-cursor");
    };
    const release = (event: MouseEvent) => {
      if (reduce.matches || event.detail === 0) return;
      for (let index = 0; index < BATS_PER_CLICK; index++) {
        const bat = pool[next++ % POOL_SIZE];
        bat.getAnimations({ subtree: true }).forEach(animation => animation.cancel());
        const angle = -Math.PI + (Math.PI * index) / (BATS_PER_CLICK - 1);
        const distance = 125 + (index % 3) * 65;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance - 95;
        const x = event.clientX;
        const y = event.clientY;
        const animation = bat.animate([
          { transform: `translate3d(${x}px,${y}px,0) scale(.3)`, opacity: 0 },
          { transform: `translate3d(${x + dx * .2}px,${y + dy * .2}px,0) scale(.9)`, opacity: .9, offset: .15 },
          { transform: `translate3d(${x + dx * .7}px,${y + dy * .65}px,0) rotate(${dx * .05}deg) scale(.75)`, opacity: .8, offset: .65 },
          { transform: `translate3d(${x + dx}px,${y + dy}px,0) rotate(${dx * .08}deg) scale(.4)`, opacity: 0 },
        ], { duration: 1400 + index * 65, delay: index * 17, easing: "cubic-bezier(.15,.6,.35,1)" });
        animations.add(animation);
        animation.onfinish = () => { animations.delete(animation); animation.cancel(); };
        animation.oncancel = () => animations.delete(animation);
        bat.querySelectorAll(".bat-wing").forEach(wing => {
          const flap = wing.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(.2) rotate(8deg)" }], { duration: 130, iterations: 13, direction: "alternate", easing: "ease-in-out" });
          animations.add(flap);
          flap.onfinish = () => { animations.delete(flap); flap.cancel(); };
          flap.oncancel = () => animations.delete(flap);
        });
      }
    };
    const mediaChange = () => {
      hide();
      if (reduce.matches) animations.forEach(animation => animation.cancel());
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("click", release, { passive: true });
    document.addEventListener("pointerleave", hide);
    fine.addEventListener("change", mediaChange);
    reduce.addEventListener("change", mediaChange);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("click", release);
      document.removeEventListener("pointerleave", hide);
      fine.removeEventListener("change", mediaChange);
      reduce.removeEventListener("change", mediaChange);
      animations.forEach(animation => animation.cancel());
      hide();
    };
  }, [effectsEnabled]);

  return <div className="bat-cursor" ref={rootRef} aria-hidden="true">
    <span className="bat-cursor-target" />
    <div className="bat-cursor-pointer" ref={pointerRef}><BatGlyph /></div>
    <div className="click-flock" ref={flockRef}>{Array.from({ length: POOL_SIZE }, (_, i) => <div className="click-bat" key={i} style={{ width: 22 + (i % 4) * 5 }}><BatGlyph /></div>)}</div>
  </div>;
}
