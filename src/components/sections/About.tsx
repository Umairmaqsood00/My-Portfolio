"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/content/site";
import { journey } from "@/content/journey";

export function About() {
  const [education, setEducation] = useState(false);

  return (
    <section id="about" aria-labelledby="about-title" className="section-wrap">
      <div className="section-body grid items-start gap-12 md:grid-cols-[0.8fr_1.35fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-sm md:mt-6">
          <figure className="portrait group relative -rotate-3 overflow-hidden rounded-3xl border border-line-strong transition-transform duration-700 ease-out-expo hover:rotate-0">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(min-width: 768px) 30vw, 90vw"
                className="object-cover object-[50%_32%] transition-transform duration-700 ease-out-expo group-hover:scale-105"
              />
            </div>
            <figcaption className="flex items-center justify-between bg-ink-2 px-5 py-4 text-sm">
              {site.name}
              <span className="font-mono text-xs text-paper-dim">{site.location}</span>
            </figcaption>
          </figure>
          <div className="mt-12 text-center">
            <p className="eyebrow mb-3">Off the keyboard</p>
            <p className="text-sm leading-7 text-paper-dim">{site.hobbies.join("  ·  ")}</p>
          </div>
        </div>
        <div>
          <h2 id="about-title" className="section-heading">Hi, I’m <em>{site.firstName}.</em></h2>
          <div role="group" aria-label="About Umair" className="choices my-7">
            <button type="button" aria-pressed={!education} onClick={() => setEducation(false)}>My story</button>
            <button type="button" aria-pressed={education} onClick={() => setEducation(true)}>Education</button>
          </div>
          {education ? (
            <ol className="appear ml-1 space-y-8 border-l border-line-strong pl-7">
              {journey.map((item) => (
                <li key={item.period} className="relative">
                  <span aria-hidden className="absolute -left-[33px] top-1 size-[9px] rounded-full bg-volt shadow-[0_0_14px_var(--volt)]" />
                  <p className="font-mono text-xs text-volt">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-1 text-paper-dim">{item.place}</p>
                  {item.tags && <p className="mt-3 text-sm leading-relaxed text-paper-mute">{item.tags.join(" · ")}</p>}
                </li>
              ))}
            </ol>
          ) : (
            <div className="appear max-w-[65ch] space-y-5 text-base leading-relaxed text-paper-dim lg:text-lg">
              {site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          )}
          <p className="mt-9 border-l-2 border-volt pl-6 font-serif text-[clamp(1.5rem,2vw,2.15rem)] leading-tight italic">
            {site.mission}
          </p>
        </div>
      </div>
    </section>
  );
}
