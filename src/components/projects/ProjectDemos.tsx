"use client";

import { useState, type ReactNode } from "react";
import { blueSatQuestionCount } from "@/content/projects";

function DemoFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="relative w-full min-w-0">
      <h4 className="eyebrow mb-4 text-volt">{title}</h4>
      {children}
    </section>
  );
}

function DemoMetric({ value, label, live, children }: {
  value: string;
  label: string;
  live?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="project-demo-panel relative isolate flex min-h-36 items-center overflow-hidden py-6 sm:min-h-44">
      <div className="relative z-10 min-w-0" aria-live={live ? "polite" : undefined} aria-atomic={live}>
        <p className="project-demo-value">{value}</p>
        <p className="mt-2 text-xs text-paper-dim sm:text-sm">{label}</p>
      </div>
      {children}
    </div>
  );
}

const workflow = [
  {
    label: "Collect",
    title: "Extract from past papers",
    description: "Playwright collects questions, formulas, tables and diagrams.",
    graphic: [
      "010010001", "100000100", "010100010", "000011001",
      "100100100", "001001000", "010000110",
    ],
  },
  {
    label: "Validate",
    title: "Build a searchable bank",
    description: "Background jobs check the questions so admins can edit and publish them.",
    graphic: [
      "000000000", "011111110", "010101010", "011111110",
      "010101010", "011111110", "000000000",
    ],
  },
  {
    label: "Practice",
    title: "Take a timed test",
    description: "Students get a score and can review each answer after the test.",
    graphic: [
      "000000010", "000000110", "000001100", "010011000",
      "011110000", "001100000", "000000000",
    ],
  },
];

export function BlueSatVisual() {
  const [active, setActive] = useState(0);
  const step = workflow[active];

  return (
    <DemoFrame title="From past papers to practice">
      <DemoMetric value={blueSatQuestionCount} label="Questions in the bank">
        <div aria-hidden className="blue-sat-particles absolute inset-y-5 right-1 grid w-[46%] grid-cols-9 place-items-center sm:right-4">
          {step.graphic.join("").split("").map((dot, index) => (
            <span
              key={index}
              data-lit={dot === "1"}
              style={{ transitionDelay: `${(index % 9) * 18}ms` }}
            />
          ))}
        </div>
      </DemoMetric>

      <div role="group" aria-label="Explore the workflow" className="my-4 grid grid-cols-3 gap-2">
        {workflow.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-controls="blue-sat-step"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="project-demo-button"
          >
            {label}
          </button>
        ))}
      </div>

      <div id="blue-sat-step" aria-live="polite" aria-atomic="true" className="project-demo-panel grid min-h-32 content-center py-4">
        <div key={step.label} className="appear">
          <p className="font-medium leading-snug text-paper">{step.title}</p>
          <p className="mt-1.5 max-w-[44ch] text-sm leading-relaxed text-paper-dim">{step.description}</p>
        </div>
      </div>
    </DemoFrame>
  );
}

const scores = [
  { name: "Math", values: [510, 570, 560, 620, 670, 710] },
  { name: "Reading & Writing", values: [560, 590, 640, 610, 650, 690] },
];

export function PlatformVisual() {
  const [section, setSection] = useState(scores[0]);
  const [test, setTest] = useState(5);
  return (
    <DemoFrame title="Sample practice scores">
      <DemoMetric
        value={String(section.values[test])}
        label={`Out of 800 · Test ${test + 1}`}
        live
      />
      <div role="group" aria-label="Test section" className="my-4 grid grid-cols-2 gap-2">
        {scores.map((score) => (
          <button
            key={score.name}
            type="button"
            onClick={() => setSection(score)}
            aria-pressed={section === score}
            className="project-demo-button"
          >
            {score.name}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Select a practice test" className="project-demo-panel flex h-32 gap-1.5 py-3 sm:gap-3">
        {section.values.map((value, i) => (
          <button
            key={i}
            type="button"
            aria-pressed={test === i}
            aria-label={`Test ${i + 1}, ${value} points`}
            onClick={() => setTest(i)}
            className="group flex min-w-0 flex-1 flex-col items-center justify-end gap-1 rounded-md font-mono text-xs text-paper-dim transition-colors aria-pressed:text-volt"
          >
            <span
              aria-hidden
              className="w-full max-w-11 rounded-t-md bg-volt/20 transition-[height,background-color] duration-400 ease-out-expo group-hover:bg-volt/50 group-aria-pressed:bg-volt"
              style={{ height: `${value / 800 * 72}%` }}
            />
            {i + 1}
          </button>
        ))}
      </div>
    </DemoFrame>
  );
}

const rupees = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

export function MobileVisual() {
  const [total, setTotal] = useState(4800);
  const [people, setPeople] = useState(4);
  return (
    <DemoFrame title="Split a dinner bill">
      <DemoMetric value={`Rs ${rupees.format(total / people)}`} label="Each person pays" live />
      <div className="project-demo-panel mt-4 flex min-h-47 flex-col justify-between py-4">
        <div>
          <label htmlFor="bill" className="flex items-center justify-between gap-2 text-sm text-paper-dim">
            Bill total
            <span className="font-semibold tabular-nums text-paper">Rs {rupees.format(total)}</span>
          </label>
          <input
            id="bill"
            type="range"
            aria-label="Bill total in rupees"
            className="mt-2 block h-8 w-full cursor-pointer accent-volt"
            min="600"
            max="18000"
            step="120"
            value={total}
            onChange={(event) => setTotal(Number(event.target.value))}
          />
        </div>
        <div className="mt-3 flex items-center gap-3 border-t border-line pt-3 text-sm">
          <span className="mr-auto text-paper-dim">People</span>
          <button type="button" aria-label="Remove a person" disabled={people <= 2} onClick={() => setPeople(people - 1)} className="project-demo-button w-11">−</button>
          <span className="w-4 text-center font-mono">{people}</span>
          <button type="button" aria-label="Add a person" disabled={people >= 6} onClick={() => setPeople(people + 1)} className="project-demo-button w-11">+</button>
        </div>
      </div>
    </DemoFrame>
  );
}
