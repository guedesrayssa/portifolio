"use client";

import { useEffect, useRef } from "react";
import { useEffects } from "./MotionProvider";

const columns = 76;
const cell = 10;
const side = columns * cell;
const glyphs = " .:;-~+*=ox%#@";
const samples = columns * 2;
const center = (samples - 1) / 2;
const tau = Math.PI * 2;

// Cache the glyphs so text layout stays out of the animation loop.
function makeAtlas() {
  const atlas = document.createElement("canvas");
  atlas.width = cell * glyphs.length;
  atlas.height = cell;
  const ctx = atlas.getContext("2d")!;
  ctx.font = `bold ${cell}px monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 1; i < glyphs.length; i++) {
    ctx.fillStyle = `rgba(255,255,255,${.38 + .62 * i / (glyphs.length - 1)})`;
    ctx.fillText(glyphs[i], (i + .5) * cell, cell / 2);
  }
  return Array.from(glyphs, (_, i) =>
    new Uint32Array(ctx.getImageData(i * cell, 0, cell, cell).data.buffer)
  );
}

function createRenderer(ctx: CanvasRenderingContext2D) {
  const atlas = makeAtlas();
  const previous = new Uint8Array(columns * columns);
  const frame = ctx.createImageData(side, side);
  const pixels = new Uint32Array(frame.data.buffer);
  const depth = new Float32Array(samples * samples);
  const light = new Float32Array(depth.length);
  const tube = 6.6;

  // Sweep a round cross-section along each tilted circle. Both orbits share
  // the same projection origin, including when one passes behind the cube.
  function ring(radius: number, tilt: number, roll: number) {
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const cr = Math.cos(roll), sr = Math.sin(roll);
    const steps = 224;
    for (let i = 0; i < steps; i++) {
      const x = radius * Math.cos(tau * i / steps);
      const y = radius * Math.sin(tau * i / steps);
      const cx = center + x * cr - y * ct * sr;
      const cy = center + x * sr + y * ct * cr;
      const cz = y * st;
      for (let row = Math.ceil(cy - tube); row <= cy + tube; row++) {
        const dy = row - cy;
        const half = Math.sqrt(tube * tube - dy * dy);
        for (let col = Math.ceil(cx - half); col <= cx + half; col++) {
          const dx = col - cx;
          const dz = Math.sqrt(Math.max(0, tube * tube - dy * dy - dx * dx));
          const z = cz + dz;
          const index = row * samples + col;
          if (z <= depth[index]) continue;
          depth[index] = z;
          const diffuse = Math.max(0, (-.52 * dx - .68 * dy + .51 * dz) / tube);
          light[index] = (.23 + .84 * diffuse) * (.78 + .22 * z / radius);
        }
      }
    }
  }

  function cube(angle: number) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const pitch = .48, cp = Math.cos(pitch), sp = Math.sin(pitch);
    const axes = [[c, s * sp, -s * cp], [0, cp, sp], [s, -c * sp, c * cp]];
    const size = 18;
    for (const [nx, ny, nz] of axes) {
      if (Math.abs(nz) < .001) continue;
      const sign = Math.sign(nz);
      const shade = .21 + .8 * Math.max(0, sign * (-.52 * nx - .68 * ny + .51 * nz));
      for (let row = 44; row < samples - 44; row++) {
        const y = row - center;
        for (let col = 44; col < samples - 44; col++) {
          const x = col - center;
          const z = (sign * size - x * nx - y * ny) / nz;
          const index = row * samples + col;
          if (z <= depth[index]) continue;
          const localY = cp * y + sp * z;
          const localZ = cp * z - sp * y;
          if (Math.max(Math.abs(c*x - s*localZ), Math.abs(localY), Math.abs(s*x + c*localZ)) > size + .001) continue;
          depth[index] = z;
          light[index] = shade;
        }
      }
    }
  }

  return (time: number) => {
    depth.fill(-Infinity);
    light.fill(0);
    cube(.6 + time * .46);
    ring(63, 1.19 + .22 * Math.sin(time * .52), .27 * Math.cos(time * .68));
    ring(48, .54 + time * .54, -.65 - time * .36);
    // Average four samples, update changed cells, then submit one frame.
    for (let y = 0; y < columns; y++) {
      for (let x = 0; x < columns; x++) {
        const i = (y * samples + x) * 2;
        const value = (light[i] + light[i+1] + light[i+samples] + light[i+samples+1]) / 4;
        const glyph = Math.min(glyphs.length - 1, Math.round(value * glyphs.length));
        const index = y * columns + x;
        if (glyph === previous[index]) continue;
        previous[index] = glyph;
        const tile = atlas[glyph];
        let dest = (y * side + x) * cell;
        for (let row = 0; row < cell; row++, dest += side) {
          for (let col = 0; col < cell; col++) pixels[dest + col] = tile[row * cell + col];
        }
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
}

export function AsciiRings() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const { effectsEnabled } = useEffects();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const render = createRenderer(ctx);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    const tick = (now: number) => {
      if (previous) elapsed.current += Math.min(now - previous, 50) / 1000;
      previous = now;
      render(elapsed.current);
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (effectsEnabled && visible && !reduced.matches && !document.hidden) {
        frame = requestAnimationFrame(tick);
      }
    };
    render(elapsed.current);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [effectsEnabled]);

  return (
    <div className="ascii-rings" aria-hidden>
      <canvas ref={canvasRef} width={side} height={side} />
    </div>
  );
}
