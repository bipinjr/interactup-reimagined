import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, AtSign, Briefcase, MessageCircle, Mic, Globe } from "lucide-react";
import type { ReactNode } from "react";
import { LINKS } from "./data";
import { cx, ext, useReducedMotion } from "./lib";
import { PAGES } from "./router";
import { EASE_OUT, Reveal, SplitWords } from "./components/ui";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";

export function PageHero({ index, kicker, title, accent, intro, aside }: { index: string; kicker: string; title: string; accent?: string; intro: string; aside?: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <section className="grain relative isolate overflow-hidden border-b border-white/10 pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,168,115,.16),transparent)]" />
      <div className={cx(wrap, "grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:items-end")}>
        <div>
          <motion.nav aria-label="Breadcrumb" initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE_OUT }} className="label flex items-center gap-2 text-dim-2">
            <a href="/" className="transition hover:text-paper">Home</a><span aria-hidden>/</span><span className="text-spot">{kicker}</span>
          </motion.nav>
          <h1 className="display mt-7 text-[clamp(3rem,8vw,7rem)] leading-[0.9]">
            <span className="sr-only">{title}{accent ? ` ${accent}` : ""}</span>
            <SplitWords text={title} delay={0.1} />
            {accent && <> <SplitWords text={accent} delay={0.25} wordClassName="display-wonk text-spot" /></>}
          </h1>
          <motion.div aria-hidden initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.1, delay: 0.35, ease: EASE_OUT }} className="hairline mt-8 h-px w-40 origin-left" />
        </div>
        <motion.div initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT }}>
          <p className="font-mono text-xs text-spot">{index}</p>
          <p className="mt-3 max-w-md text-lg leading-relaxed text-dim">{intro}</p>
          {aside}
        </motion.div>
      </div>
    </section>
  );
}

const BLURB: Record<string, string> = {
  "/booth": "Speak for 30 seconds on a random topic and get your pace and filler words back.",
  "/programmes": "Thirteen ecosystems, live industry projects and the certificate streak ladder.",
  "/campus": "Chapters, competitions and the campus immersion cost estimator.",
  "/gallery": "Leader talks, speaking battles and workshops from recent seasons.",
  "/committee": "The student committee that runs the circles, battles and meetups.",
  "/contact": "Community links, application forms and answers to common questions.",
};

export function Explore() {
  const pages = PAGES.filter((p) => p.path !== "/");
  return (
    <section aria-labelledby="explore-title" className="py-24 sm:py-32">
      <div className={wrap}>
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-5 flex items-center gap-3 text-spot"><span className="h-px w-8 bg-spot" />The full programme</p>
            <h2 id="explore-title" className="display text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.95]">Six rooms. <em className="display-wonk text-spot">Pick a door.</em></h2>
          </div>
          <p className="max-w-sm text-lg text-dim">Every part of InteractUp has its own page. Start anywhere.</p>
        </Reveal>
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p, i) => (
            <li key={p.path} className="bg-ink">
              <Reveal delay={0.05 * i} className="h-full">
                <a href={p.path} className="press group relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:bg-ink-2 sm:p-8">
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-spot via-spot-2 to-transparent transition-transform duration-700 ease-[cubic-bezier(.23,1,.32,1)] group-hover:scale-x-100" />
                  <span className="flex items-center justify-between font-mono text-xs text-dim-2">
                    <span>0{i + 1}</span>
                    <ArrowUpRight className="size-5 text-dim transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-spot" aria-hidden />
                  </span>
                  <span>
                    <span className="display block text-4xl transition duration-500 group-hover:text-spot-2">{p.label}</span>
                    <span className="mt-3 block max-w-xs text-sm leading-relaxed text-dim">{BLURB[p.path]}</span>
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NextPage({ current }: { current: string }) {
  const i = PAGES.findIndex((p) => p.path === current);
  const next = PAGES[(i + 1) % PAGES.length];
  return (
    <section className="border-t border-white/10">
      <a href={next.path} className="group block py-16 sm:py-24">
        <div className={cx(wrap, "flex items-end justify-between gap-6")}>
          <div>
            <p className="label text-dim-2">Next page</p>
            <p className="display mt-4 text-[clamp(2.6rem,7vw,6rem)] leading-none transition duration-700 group-hover:translate-x-2 group-hover:text-spot-2">{next.label}</p>
          </div>
          <span className="grid size-16 shrink-0 place-items-center rounded-full border border-white/15 transition duration-500 group-hover:border-spot group-hover:bg-spot group-hover:text-ink sm:size-20">
            <ArrowRight className="size-6 transition duration-500 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </a>
    </section>
  );
}

const CHANNELS = [
  { icon: MessageCircle, name: "WhatsApp community", body: "Weekly battles, circles and leader talks are announced here first.", href: LINKS.whatsapp, cta: "Join free" },
  { icon: Mic, name: "Speaker booth group", body: "Daily 30-second speaking prompts with peers.", href: LINKS.whatsappBooth, cta: "Join the booth" },
  { icon: Briefcase, name: "LinkedIn", body: "Programme news, certificates and community highlights.", href: LINKS.linkedin, cta: "Follow" },
  { icon: AtSign, name: "Instagram", body: "Event reels and behind-the-scenes from the stage.", href: LINKS.instagram, cta: "@interactup" },
  { icon: Globe, name: "interactup.in", body: "The original InteractUp website.", href: "https://interactup.in", cta: "Visit" },
];

export function Channels() {
  return (
    <section aria-labelledby="channels-title" className="py-24 sm:py-32">
      <div className={wrap}>
        <h2 id="channels-title" className="sr-only">Ways to reach InteractUp</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHANNELS.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={0.06 * i} className="h-full">
                <a {...ext} href={c.href} className="press group flex h-full flex-col rounded-3xl border border-white/10 bg-ink-2/60 p-7 transition duration-500 hover:-translate-y-1 hover:border-spot/50">
                  <c.icon className="size-6 text-spot" aria-hidden />
                  <span className="display mt-8 text-3xl">{c.name}</span>
                  <span className="mt-3 flex-1 text-sm leading-relaxed text-dim">{c.body}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-paper">{c.cta}<ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function NotFound() {
  return (
    <section className="grid min-h-[80svh] place-items-center px-5 pt-32 text-center">
      <div>
        <p className="label text-spot">404 · Off stage</p>
        <h1 className="display mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.9]">This spotlight is <em className="display-wonk text-spot">empty.</em></h1>
        <a href="/" className="press mt-10 inline-flex items-center gap-2 rounded-xl bg-paper px-6 py-3.5 font-medium text-ink">Back to the home stage <ArrowRight className="size-4" aria-hidden /></a>
      </div>
    </section>
  );
}
