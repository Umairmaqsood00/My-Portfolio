"use client";

import { useState } from "react";
import { archive, projects, type Project } from "@/content/projects";
import { ProjectVisual } from "@/components/projects/ProjectVisual";

export function Projects() {
  const [project, setProject] = useState(projects[0]);

  return (
    <section id="work" aria-labelledby="work-title" className="section-wrap">
      <div className="section-body">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 id="work-title" className="section-heading">
            Selected <em>work.</em>
          </h2>
          <div role="group" aria-label="Select a project" className="choices">
            {projects.map((item) => (
              <button key={item.slug} type="button" aria-pressed={item === project} onClick={() => setProject(item)}>
                {item.title}
              </button>
            ))}
          </div>
        </div>
        <ProjectPanel key={project.slug} project={project} />
        {archive.length > 0 && <Archive />}
      </div>
    </section>
  );
}

function ProjectPanel({ project: p }: { project: Project }) {
  return (
    <article className="appear grid items-center gap-8 lg:grid-cols-[1.14fr_1fr] lg:gap-[5vw]">
      <div data-demo={p.visual} className="demo-sky relative grid place-items-center overflow-hidden rounded-[2rem] px-4 py-12 sm:px-10 sm:py-16">
        <ProjectVisual project={p} />
        <span className="absolute bottom-4 font-mono text-[0.67rem] tracking-widest text-white/90 uppercase">
          {p.image ? "Product preview" : "Interactive demo"}
        </span>
      </div>
      <div>
        <p className="eyebrow mb-4 text-volt">{p.kicker}</p>
        <h3 className="display text-[clamp(2.6rem,4vw,4.25rem)] leading-none">{p.title}</h3>
        <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-paper-dim">{p.summary}</p>
        <ul aria-label="Tech stack" className="mt-6 flex flex-wrap gap-2">
          {p.stack.map((item) => (
            <li key={item} className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs text-paper-dim">
              {item}
            </li>
          ))}
        </ul>
        <details className="group mt-7 border-y border-line-strong">
          <summary className="flex cursor-pointer items-center justify-between py-4 text-sm font-medium hover:text-volt">
            How I built it
            <span aria-hidden className="text-xl transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="appear pb-5 text-sm leading-relaxed text-paper-dim">
            <p>{p.problem}</p>
            <ul className="mt-4 list-disc space-y-2 pl-4 marker:text-volt">
              {p.built.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {p.privateRepo && !p.repo && <p className="mt-4">Private repository · Walkthrough available on request</p>}
          </div>
        </details>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="primary-action">Visit site <span aria-hidden>↗</span></a>}
          {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="primary-action">View on GitHub <span aria-hidden>↗</span></a>}
        </div>
      </div>
    </article>
  );
}

function Archive() {
  return (
    <div className="mt-32 border-t border-line pt-10 md:mt-48">
      <div className="grid gap-8 md:grid-cols-12">
        <p className="eyebrow md:col-span-3">Earlier builds</p>
        <ul className="md:col-span-9">
          {archive.map((a) => (
            <li key={a.title} className="border-b border-line">
              <a href={a.repo} target="_blank" rel="noreferrer" className="group grid gap-2 py-6 transition-colors md:grid-cols-[1.2fr_1fr_auto] md:items-baseline md:gap-8">
                <span className="text-2xl font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-volt md:text-3xl">{a.title}</span>
                <span className="text-sm text-paper-dim">
                  <span className="font-mono text-xs text-paper">{a.stack}</span>
                  <br />
                  {a.note}
                </span>
                <span aria-hidden className="hidden text-xl text-paper-mute transition-all duration-500 group-hover:text-volt md:block">↗</span>
                <span className="sr-only">(GitHub, opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
