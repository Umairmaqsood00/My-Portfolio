"use client";

import { useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-wrap overflow-hidden !pb-0">
      <div aria-hidden className="night-sky pointer-events-none absolute inset-0 opacity-50" />
      <div aria-hidden className="horizon" />
      <div className="section-body relative">
        <h2 id="contact-title" className="section-heading">Let’s <em>talk.</em></h2>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg text-paper-dim">
              Open to internships, freelance projects and interesting collaborations, or just a conversation about tech and AI.
            </p>
            <EmailCopy />
            <ul className="mt-8 border-t border-line">
              {site.socials.map((s) => (
                <li key={s.label} className="border-b border-line">
                  <a href={s.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-3">
                    <span className="text-lg transition-transform duration-500 ease-out-expo group-hover:translate-x-2">{s.label}</span>
                    <span className="flex items-center gap-4 font-mono text-xs text-paper-mute">
                      <span className="hidden sm:inline">{s.handle}</span>
                      <span aria-hidden className="text-base transition-all duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-volt">
                        ↗
                      </span>
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function EmailCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <div className="mt-10">
      <a href={`mailto:${site.email}`} className="group inline-block text-[clamp(0.95rem,5vw,1.6rem)] font-medium tracking-tight lg:text-[clamp(1rem,1.7vw,1.55rem)]">
        {site.email}
        <span className="mt-2 block h-px w-full origin-left scale-x-[0.25] bg-volt transition-transform duration-700 ease-out-expo group-hover:scale-x-100" />
      </a>
      <button type="button" onClick={copy} className="eyebrow mt-3 block transition-colors hover:text-volt" aria-live="polite">
        {copied ? "Copied ✓" : "Copy address"}
      </button>
    </div>
  );
}

type Status = "idle" | "sending" | "sent" | "error";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (status === "sending") return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(site.formspree, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const field =
    "block w-full rounded-xl border border-line-strong bg-ink/80 px-4 pt-8 pb-3 text-base text-paper outline-none transition-colors placeholder:text-transparent focus:border-volt";
  const label = "absolute left-4 top-3 text-xs text-paper-dim";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby="form-status">
      <input type="hidden" name="_subject" value="New portfolio contact" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" required autoComplete="name" placeholder="Name" className={field} />
          <label htmlFor="cf-name" className={label}>Your name</label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
          <label htmlFor="cf-email" className={label}>Email</label>
        </div>
      </div>
      <div className="relative">
        <input id="cf-subject" name="subject" required placeholder="Subject" className={field} />
        <label htmlFor="cf-subject" className={label}>Subject</label>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required rows={5} placeholder="Message" className={`${field} resize-y`} />
        <label htmlFor="cf-message" className={label}>Tell me about your project</label>
      </div>
      {/* honeypot */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <div className="flex flex-wrap items-center gap-6 pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group primary-action disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">→</span>
        </button>
        <p id="form-status" role="status" aria-live="polite" className="text-sm">
          {status === "sent" && <span className="text-volt">Thanks, your message is on its way. I&apos;ll reply soon.</span>}
          {status === "error" && (
            <span className="text-[#ff8a7a]">
              Something went wrong. Please email me directly at {site.email}.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}

const clockFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timezone });
const lahoreTime = () => clockFmt.format(new Date());
const subscribeMinute = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
};

function Footer() {
  const time = useSyncExternalStore(subscribeMinute, lahoreTime, () => null);
  const year = useSyncExternalStore(subscribeMinute, () => new Date().getFullYear(), () => null);

  return (
    <footer className="gutter relative mt-28 border-t border-line bg-ink/70 py-8 md:mt-36">
      <div className="flex flex-col gap-6 text-sm text-paper-dim md:flex-row md:items-center md:justify-between">
        <div>
          <p>
            © {year ?? ""} {site.name}. Designed &amp; built from scratch.
          </p>
        </div>
        <p className="font-mono text-xs">
          Lahore <span className="text-paper">{time ?? "--:--"}</span> PKT
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 self-start text-paper transition-colors hover:text-volt md:self-auto"
        >
          Back to top
          <span aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">↑</span>
        </a>
      </div>
    </footer>
  );
}
