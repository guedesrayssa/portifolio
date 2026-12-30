"use client";

import { useEffect, useRef } from "react";
import { useEffects } from "./MotionProvider";

export function AsciiFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { effectsEnabled } = useEffects();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const update = () => {
      if (effectsEnabled && visible && !reduced.matches && document.visibilityState === "visible") {
        void video.play().catch(() => {});
      } else {
        video.pause();
        if (reduced.matches) video.currentTime = 0;
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: .08 });
    observer.observe(video);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    update();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [effectsEnabled]);

  return (
    <figure className="ascii-film" aria-hidden="true">
      <video ref={videoRef} className="ascii-film-video" autoPlay muted loop playsInline preload="metadata">
        <source src="/folio-ascii.mp4" type="video/mp4" />
      </video>
    </figure>
  );
}
