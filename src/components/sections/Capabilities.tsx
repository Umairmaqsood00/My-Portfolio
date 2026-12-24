"use client";

import { useEffect, useRef, useState } from "react";
import { foundations, skillGroups, skillUsage } from "@/content/skills";

function SkillMap({ items }: { items: string[] }) {
  const [selected, setSelected] = useState(items[0]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const usage = skillUsage[selected] ?? [];

  useEffect(() => {
    const surface = canvas.current!;
    const map = surface.parentElement!;
    const nodes = Array.from(map.querySelectorAll("button"));
    function draw() {
      const ctx = surface.getContext("2d");
      if (!ctx) return;
      const scale = Math.min(window.devicePixelRatio, 2);
      surface.width = map.clientWidth * scale;
      surface.height = map.clientHeight * scale;
      ctx.scale(scale, scale);
      const points = nodes.map((node) => ({
        x: node.offsetLeft + node.offsetWidth / 2,
        y: node.offsetTop + node.offsetHeight / 2,
      }));
      const active = items.indexOf(selected);
      const columns = getComputedStyle(map).gridTemplateColumns.split(" ").length;

      points.forEach((p, i) => {
        const adjacent = [i + columns];
        if ((i + 1) % columns) adjacent.push(i + 1, i + columns + 1);
        for (const j of adjacent) {
          const other = points[j];
          if (!other) continue;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = i === active || j === active ? "#b4ff3999" : "#c4e2ff35";
          ctx.stroke();
        }
      });
    }
    const observer = new ResizeObserver(draw);
    observer.observe(map);
    return () => observer.disconnect();
  }, [selected, items]);

  return (
    <div className="appear flex flex-col-reverse rounded-3xl border border-line-strong bg-[#0c1115] sm:flex-col">
      <div className={`star-map relative grid items-center justify-items-center gap-x-2 gap-y-9 px-2 py-14 sm:gap-x-5 sm:px-8 ${items.length > 2 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-2"}`}>
        <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
        {items.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={selected === name}
            onClick={() => setSelected(name)}
            className="skill-star"
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="sticky top-16 z-10 flex min-h-24 flex-col justify-center gap-1 rounded-t-3xl border-b border-line bg-ink px-5 py-3 sm:static sm:min-h-0 sm:flex-row sm:items-baseline sm:justify-between sm:rounded-b-3xl sm:rounded-t-none sm:border-t sm:border-b-0 sm:px-8 sm:py-5">
        <strong className="text-lg font-medium text-volt">{selected}</strong>
        <p key={selected} className="appear text-sm text-paper-dim">
          {usage.length ? `Used in ${usage.join(", ")}` : "Coursework & practice"}
        </p>
      </div>
    </div>
  );
}

export function Capabilities() {
  const [group, setGroup] = useState(skillGroups[0]);
  return (
    <section id="stack" aria-labelledby="stack-title" className="section-wrap">
      <div className="section-body">
        <h2 id="stack-title" className="section-heading">My <em>stack.</em></h2>
        <p className="mt-4 text-paper-dim">Pick a tool to see where I’ve used it.</p>
        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[13rem_1fr] lg:gap-12">
          <div className="choices lg:flex-col lg:[&>button]:text-left" role="group" aria-label="Skill groups">
            {skillGroups.map((item) => (
              <button key={item.id} type="button" aria-pressed={item === group} onClick={() => setGroup(item)}>
                {item.label}
              </button>
            ))}
          </div>
          <div>
            <p className="mb-4 text-sm text-paper-dim">{group.blurb}</p>
            <SkillMap key={group.id} items={group.items} />
          </div>
        </div>
        <div className="mt-12 grid items-baseline gap-4 border-t border-line pt-6 lg:grid-cols-[13rem_1fr] lg:gap-12">
          <h3 className="eyebrow">Foundations</h3>
          <p className="leading-loose text-paper-dim">{foundations.join("  ·  ")}</p>
        </div>
      </div>
    </section>
  );
}
