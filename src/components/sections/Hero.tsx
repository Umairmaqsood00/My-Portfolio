import { site } from "@/content/site";
import { Constellation } from "@/components/three/Constellation";

export function Hero() {
  return (
    <section id="top" aria-labelledby="name" className="gutter mx-auto grid min-h-svh max-w-[100rem] items-center gap-2 pt-20 pb-6 md:grid-cols-2 md:pt-24 md:pb-12">
      <div className="text-center md:pl-[3vw] md:text-left">
        <p className="font-mono text-[clamp(0.65rem,1vw,0.82rem)] tracking-[0.12em] text-volt uppercase">
          {site.role}
        </p>
        <h1 id="name" className="display mt-6 text-[clamp(4rem,16vw,6rem)] md:text-[clamp(5rem,10.2vw,10.25rem)]">
          {site.firstName}{" "}
          <span className="block font-serif font-normal italic tracking-normal">
            {site.lastName}<span className="text-volt">.</span>
          </span>
        </h1>
        <p className="mx-auto mt-7 max-w-[34ch] text-base text-paper-dim md:mx-0 md:mt-10 md:text-[clamp(1rem,1.5vw,1.36rem)]">
          I build web and mobile apps, AI tools and automations in {site.location}.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm md:mt-9 md:justify-start">
          <a href="#work" className="primary-action">
            Explore my work <span aria-hidden>↓</span>
          </a>
          <a href="#contact" className="rounded-full border border-line-strong px-5 py-3.5 transition-colors hover:border-paper">
            Get in touch
          </a>
        </div>
      </div>
      <Constellation />
    </section>
  );
}
