"use client";

import { figures } from "./constellations";
import { useEffect, useRef, useState } from "react";

export function Constellation() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof import("./constellationScene").mountConstellation> | null>(null);
  const [shape, setShape] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;

    const updateMotion = () => setPaused(motion.matches);
    updateMotion();
    motion.addEventListener("change", updateMotion);

    import("./constellationScene").then(({ mountConstellation }) => {
      if (disposed) return;
      scene.current = mountConstellation(element, motion.matches, setShape);
      setReady(true);
    }).catch(() => setReady(false));

    return () => {
      disposed = true;
      motion.removeEventListener("change", updateMotion);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setPaused(paused);
  }, [paused]);

  return (
    <div className="relative mx-auto w-full max-w-[min(25rem,43svh)] md:max-w-[min(50rem,82svh)]">
      <div aria-hidden className="pointer-events-none absolute -inset-[12%] bg-[radial-gradient(ellipse_at_center,rgb(158_216_97/0.07),transparent_67%)]" />
      <button
        type="button"
        disabled={!ready}
        aria-label={`Change constellation. Currently ${figures[shape].name}`}
        className="relative block aspect-square w-full touch-manipulation cursor-pointer bg-contain bg-center bg-no-repeat disabled:cursor-auto"
        style={{ backgroundImage: ready ? undefined : "url(/images/constellation.webp)" }}
      >
        <canvas ref={canvas} aria-hidden className={`size-full [mask-image:radial-gradient(ellipse,black_59%,transparent_72%)] ${ready ? "visible" : "invisible"}`} />
      </button>
      <div className={`pointer-events-none absolute inset-x-0 -bottom-3 flex md:bottom-0 items-center justify-center gap-3 font-mono text-xs text-paper-dim ${ready ? "visible" : "invisible"}`}>
        <span className="pointer-events-none">Tap to transform</span>
        <button
          type="button"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
          className="pointer-events-auto grid size-9 cursor-pointer place-items-center rounded-full border border-line-strong transition-colors hover:border-volt hover:text-volt"
        >
          {paused ? (
            <span className="ml-0.5 border-y-[5px] border-l-[8px] border-y-transparent" />
          ) : (
            <span className="h-2.5 w-2 border-x-2" />
          )}
        </button>
      </div>
    </div>
  );
}
