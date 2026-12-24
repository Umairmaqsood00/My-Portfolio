import { BlueSatVisual, PlatformVisual, MobileVisual } from "./ProjectDemos";
import Image from "next/image";
import type { Project } from "@/content/projects";


const Node = ({ label, sub, accent = false }: { label: string; sub?: string; accent?: boolean }) => (
  <div
    className={`relative rounded-xl border px-4 py-3 backdrop-blur-sm ${accent ? "border-volt/60 bg-volt/[0.07]" : "border-line-strong bg-ink-2/80"}`}
  >
    <p className={`text-sm font-medium ${accent ? "text-volt" : "text-paper"}`}>{label}</p>
    {sub && <p className="mt-0.5 font-mono text-[0.68rem] text-paper-mute">{sub}</p>}
  </div>
);

function RagVisual() {
  const steps = [
    { label: "Course materials", sub: "PDFs · past exams" },
    { label: "Embeddings", sub: "SentenceTransformer" },
    { label: "Vector search", sub: "Qdrant · course + doc-type filters" },
    { label: "RAG generation", sub: "LangChain · Groq LLM" },
    { label: "Custom exam", sub: "FastAPI · PDF export", accent: true },
  ];
  return (
    <div className="relative grid h-full grid-cols-[auto_1fr] gap-x-5 p-6 md:p-10">
      <div className="relative w-px bg-line-strong">
        <span className="absolute left-1/2 top-0 h-16 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-volt to-transparent" />
      </div>
      <div className="flex flex-col justify-between gap-3">
        {steps.map((s) => (
          <Node key={s.label} {...s} />
        ))}
      </div>
    </div>
  );
}

function ResumeVisual({ stat }: { stat?: Project["stat"] }) {
  return (
    <div className="relative grid h-full grid-cols-[0.8fr_1fr] items-center gap-5 p-6 md:gap-8 md:p-10">
      {/* two-column PDF page */}
      <div className="aspect-[3/4] rounded-lg border border-line-strong bg-paper/[0.04] p-4">
        <div className="mb-4 h-2.5 w-2/3 rounded bg-paper/30" />
        <div className="grid grid-cols-[1fr_1.6fr] gap-3">
          {[0, 1].map((col) => (
            <div key={col} className="space-y-1.5">
              {Array.from({ length: col ? 11 : 8 }).map((_, i) => (
                <div key={i} className="h-1.5 rounded bg-paper/15" style={{ width: `${55 + ((i * 37 + col * 13) % 45)}%` }} />
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.6rem] text-paper-mute">resume.pdf</p>
      </div>
      <div className="space-y-4">
        <pre className="overflow-hidden rounded-lg border border-line-strong bg-ink-2/90 p-4 font-mono text-[0.7rem] leading-relaxed text-paper-dim">
          <span className="text-paper-mute">{"{"}</span>
          {"\n  "}<span className="text-paper">&quot;name&quot;</span>: <span className="text-volt">…</span>,
          {"\n  "}<span className="text-paper">&quot;contact&quot;</span>: <span className="text-volt">…</span>,
          {"\n  "}<span className="text-paper">&quot;skills&quot;</span>: [<span className="text-volt">…</span>],
          {"\n  "}<span className="text-paper">&quot;experience&quot;</span>: [<span className="text-volt">…</span>],
          {"\n  "}<span className="text-paper">&quot;education&quot;</span>: [<span className="text-volt">…</span>]
          {"\n"}<span className="text-paper-mute">{"}"}</span>
        </pre>
        {stat && (
          <div className="rounded-lg border border-volt/50 bg-volt/[0.07] p-4">
            <p className="display text-5xl text-volt">{stat.value}</p>
            <p className="eyebrow mt-2 text-paper-dim">{stat.label} · DistilBERT + rules</p>
          </div>
        )}
      </div>
      <span className="pointer-events-none absolute left-[44%] top-1/2 h-[3px] w-14 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-volt to-transparent" />
    </div>
  );
}

function ScreenshotVisual({ image, title }: { image: NonNullable<Project["image"]>; title: string }) {
  return (
    <div className="relative h-full p-4 md:p-8">
      <div className="relative h-full overflow-hidden rounded-lg border border-line-strong shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
        <div className="flex h-7 items-center gap-1.5 border-b border-line bg-ink-2 px-3">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-paper/20" />
          ))}
          <span className="ml-3 font-mono text-[0.6rem] text-paper-mute">{title.toLowerCase()}, live</span>
        </div>
        <div className="relative h-[calc(100%-1.75rem)]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 55vw, 92vw" className="scale-110 object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  if (project.image) return <ScreenshotVisual image={project.image} title={project.title} />;
  switch (project.visual) {
    case "rag":
      return <RagVisual />;
    case "resume":
      return <ResumeVisual stat={project.stat} />;
    case "platform":
      return <PlatformVisual />;
    case "mobile":
      return <MobileVisual />;
    case "test":
      return <BlueSatVisual />;
    default:
      return null;
  }
}
