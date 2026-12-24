"use client";

import { useState } from "react";

const questions = [
  { prompt: "If 3x + 7 = 22, what is the value of x?", choices: [3, 4, 5, 6], answer: 5, hint: "Subtract 7, then divide by 3." },
  { prompt: "A shirt costs $80. How much do you save with 15% off?", choices: [8, 12, 15, 20], answer: 12, hint: "Multiply 80 by 0.15." },
  { prompt: "A circle has a diameter of 14. What is its radius?", choices: [7, 14, 28, 49], answer: 7, hint: "The radius is half the diameter." },
];

export function TestVisual() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number>();
  const question = questions[index];
  const solved = choice === question.answer;

  return (
    <div className="demo-window">
      <div className="flex items-center justify-between text-sm font-semibold">
        <span>Math practice</span>
        <span className="font-mono text-xs">Question {index + 1} / {questions.length}</span>
      </div>
      <div className="mt-3 flex gap-1">
        {questions.map((q, i) => (
          <span key={q.prompt} className={`h-1 flex-1 rounded-full transition-colors ${i <= index ? "bg-[#544fc6]" : "bg-black/10"}`} />
        ))}
      </div>
      <h4 key={index} className="appear my-6 min-h-14 text-xl leading-snug font-semibold tracking-tight">{question.prompt}</h4>
      <div className="grid grid-cols-2 gap-2">
        {question.choices.map((value, i) => (
          <button
            key={value}
            type="button"
            aria-pressed={choice === value}
            onClick={() => setChoice(value)}
            className={`flex items-center gap-3 rounded-xl border border-black/15 px-3 py-2.5 font-semibold transition hover:border-black/60 ${solved ? "aria-pressed:bg-[#c8f19d]" : "aria-pressed:bg-[#ffd4c4]"}`}
          >
            <span className="grid size-6 place-items-center rounded-full border border-current/20 font-mono text-xs">{"ABCD"[i]}</span>
            {value}
          </button>
        ))}
      </div>
      <div className="mt-4 flex min-h-10 items-center justify-between gap-2 text-sm">
        <p role="status">{choice === undefined ? "Choose an answer" : solved ? "Correct!" : question.hint}</p>
        {solved && (
          <button type="button" className="appear rounded-full bg-[#544fc6] px-4 py-2 text-white" onClick={() => {
            setChoice(undefined);
            setIndex((index + 1) % questions.length);
          }}>
            {index === questions.length - 1 ? "Try again" : "Next question"} →
          </button>
        )}
      </div>
    </div>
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
    <div className="demo-window">
      <p className="text-sm font-medium">Sample practice scores</p>
      <div className="mt-4 flex flex-wrap gap-1">
        {scores.map((score) => (
          <button key={score.name} type="button" onClick={() => setSection(score)} aria-pressed={section === score}
            className="rounded-full border border-black/10 px-3 py-2 text-xs font-medium aria-pressed:bg-[#144c56] aria-pressed:text-white">
            {score.name}
          </button>
        ))}
      </div>
      <p className="my-5 flex items-baseline gap-2 text-sm" aria-live="polite">
        <strong className="text-4xl font-semibold tracking-tight">{section.values[test]}</strong> / 800
        <span className="ml-auto">Test {test + 1}</span>
      </p>
      <div className="flex h-32 gap-2 sm:gap-4">
        {section.values.map((value, i) => (
          <button key={i} type="button" aria-pressed={test === i} aria-label={`Test ${i+1}, ${value} points`}
            onClick={() => setTest(i)} onPointerEnter={() => setTest(i)} onFocus={() => setTest(i)}
            className="group flex flex-1 flex-col justify-end gap-2 font-mono text-xs">
            <span className="w-full rounded-md bg-[#b4d9d8] transition-all duration-500 ease-out-expo group-aria-pressed:bg-[#144c56]" style={{ height: (value - 200) / 600 * 82 + "%" }} />
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MobileVisual() {
  const [total, setTotal] = useState(4800);
  const [people, setPeople] = useState(4);
  return (
    <div className="demo-window">
      <p className="font-semibold">Split a dinner bill</p>
      <label htmlFor="bill" className="mt-6 flex items-center justify-between text-sm">
        Bill total
        <span className="font-semibold">Rs {total.toLocaleString("en-US")}</span>
      </label>
      <input id="bill" type="range" aria-label="Bill total in rupees" className="mt-2 h-6 w-full cursor-pointer accent-[#943e19]" min="600" max="18000" step="120" value={total} onChange={e => setTotal(Number(e.target.value))} />
      <div className="mt-4 flex items-center gap-5 text-sm">
        <span className="mr-auto">People</span>
        <button type="button" aria-label="Remove a person" disabled={people <= 2} onClick={() => setPeople(people - 1)} className="size-10 rounded-full border border-black/25 text-xl disabled:opacity-30">−</button>
        {people}
        <button type="button" aria-label="Add a person" disabled={people >= 6} onClick={() => setPeople(people + 1)} className="size-10 rounded-full border border-black/25 text-xl disabled:opacity-30">+</button>
      </div>
      <div className="mt-6 rounded-2xl bg-[#522716] px-5 py-4 text-[#fff2dc]">
        <p className="text-xs">Each person pays</p>
        <output className="mt-1 block text-3xl font-semibold tracking-tight">Rs {(total / people).toLocaleString("en-US")}</output>
      </div>
    </div>
  );
}
