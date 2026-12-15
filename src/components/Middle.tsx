import { useMemo, useState, type PointerEvent } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { ArrowUpRight, Check, Pause, Trophy, X } from "lucide-react";
import { CITIES, ECOSYSTEMS, GOALS, LADDER, NOW_ON_STAGE, PATHWAYS, SHOWREEL, ecoMedia, type Eco, type Goal } from "../data";
import { cx, ext } from "../lib";
import { MotionVideo, Reveal, SectionHead } from "./ui";
import Booth from "./Booth";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";

function glowMove(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function NowOnStage() {
  return (
    <section aria-labelledby="now-title" className="py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead id="now-title" act="Tonight's programme" title={<>Don't just watch. <em className="display-wonk text-spot">Jump in.</em></>} intro="Three ways to get on stage this week. Every one is free, friendly, and built for first-timers." />
        <ol className="grid gap-5 md:grid-cols-3">
          {NOW_ON_STAGE.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08}>
              <li onPointerMove={glowMove} className="glow group ticket relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[.06] bg-ink-3 p-7 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.23,1,.32,1)] hover:-translate-y-1.5 hover:border-spot/25 hover:bg-[#2a1f17]">
                <span aria-hidden className="pointer-events-none absolute -right-3 -top-6 select-none font-display text-[7.5rem] italic leading-none text-white/[.035] transition duration-700 group-hover:text-spot/10">0{i + 1}</span>
                <div className="flex items-center justify-between">
                  <span className="label text-spot">{n.tag}</span>
                  <span className="font-mono text-xs text-dim-2">No. 0{i + 1}</span>
                </div>
                <h3 className="display mt-8 text-3xl leading-tight">{n.title}</h3>
                <p className="mt-4 text-dim">{n.body}</p>
                <div className="mt-8 border-t border-dashed border-white/15 pt-5">
                  <a {...ext} href={n.href} className="inline-flex items-center gap-2 font-medium text-paper transition group-hover:text-spot">
                    {n.cta} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BoothSection() {
  return (
    <section id="booth" aria-labelledby="booth-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead id="booth-title" act="Act I · The 30-second stage" title={<>Say something.<br /><em className="display-wonk text-spot">Anything.</em> For 30 seconds.</>}
          intro="Get a surprise topic, speak for half a minute, and get an instant diagnostic: your pace, your filler words, how much of the time you actually spoke, and how well you stayed on topic." />
        <Reveal><Booth /></Reveal>
      </div>
    </section>
  );
}

export function Pathways() {
  const [tab, setTab] = useState<(typeof PATHWAYS)[number]["id"]>("student");
  const p = PATHWAYS.find((x) => x.id === tab)!;
  return (
    <section aria-labelledby="path-title" className="on-paper bg-paper py-24 text-ink sm:py-32">
      <div className={wrap}>
        <SectionHead light id="path-title" act="Our work promise" title={<>Development <em className="display-wonk text-curtain">&amp;</em> happiness.</>} intro="Dedicated pathways built for career readiness, real-world execution and honest growth, wherever you are in life." />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div role="tablist" aria-label="Who are you?" className="flex flex-col gap-2">
            {PATHWAYS.map((x) => (
              <button key={x.id} role="tab" id={`tab-${x.id}`} aria-selected={tab === x.id} aria-controls="path-panel" onClick={() => setTab(x.id)}
                className={cx("group flex items-center justify-between border-b py-5 text-left transition", tab === x.id ? "border-ink" : "border-ink/15 text-ink/45 hover:text-ink")}>
                <span className="display text-[clamp(1.8rem,3.4vw,3rem)] leading-none">{x.label}</span>
                <span className={cx("grid size-10 place-items-center rounded-full border transition", tab === x.id ? "border-ink bg-ink text-paper" : "border-ink/20")}>
                  <ArrowUpRight className={cx("size-4 transition", tab === x.id && "rotate-45")} aria-hidden />
                </span>
              </button>
            ))}
          </div>
          <div id="path-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="relative min-h-[320px] rounded-3xl bg-ink p-8 text-paper sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                <p className="label text-spot">{p.label}</p>
                <h3 className="display mt-4 text-3xl sm:text-4xl">{p.title}</h3>
                <ul className="mt-8 space-y-4">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-lg text-paper/85"><Check className="mt-1 size-5 shrink-0 text-spot" aria-hidden />{pt}</li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Ecosystems({ head = true }: { head?: boolean }) {
  const [goal, setGoal] = useState<Goal | "all">("all");
  const [open, setOpen] = useState<string | null>(null);
  const shown = goal === "all" ? ECOSYSTEMS : ECOSYSTEMS.filter((e) => e.goals.includes(goal));
  return (
    <section id="circles" aria-labelledby="eco-title" className="on-paper scroll-mt-16 bg-paper pb-24 text-ink sm:pb-32">
      <div className={wrap}>
        {head ? <div className="border-t border-ink/15 pt-20">
          <SectionHead light id="eco-title" act="13 ecosystems, one roof" title={<>Pick what you <em className="display-wonk text-curtain">came for.</em></>} intro="From beating stage fear to financial valuation, live industry projects and global exchanges. Filter by what you want, then open any card to apply." />
        </div> : <h2 id="eco-title" className="sr-only">Programmes</h2>}
        <div role="group" aria-label="Filter by goal" className="mb-8 flex flex-wrap gap-2">
          {[{ id: "all" as const, label: "Everything" }, ...GOALS].map((g) => (
            <button key={g.id} onClick={() => { setGoal(g.id); setOpen(null); }} aria-pressed={goal === g.id}
              className={cx("rounded-full border px-4 py-2 text-sm transition", goal === g.id ? "border-ink bg-ink text-paper" : "border-ink/20 hover:border-ink")}>
              {g.label}
            </button>
          ))}
        </div>
        <LayoutGroup>
          <motion.ul layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {shown.map((e) => (
                <EcoCard key={e.id} e={e} open={open === e.id} onToggle={() => setOpen(open === e.id ? null : e.id)} />
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}

function EcoCard({ e, open, onToggle }: { e: Eco; open: boolean; onToggle: () => void }) {
  return (
    <motion.li layout id={`eco-${e.id}`} style={{ scrollMarginTop: 96 }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cx("scroll-mt-24 overflow-hidden rounded-2xl border transition-colors", open ? "border-ink bg-ink text-paper sm:col-span-2 lg:row-span-2" : "border-ink/15 bg-paper-2/40 hover:border-ink/50")}>
      {ecoMedia(e.id) && <MotionVideo poster={ecoMedia(e.id)!.poster} src={ecoMedia(e.id)!.video} label={`${e.name} clip from InteractUp`} className={cx("w-full", open ? "aspect-[16/9]" : "aspect-[16/10]")} />}
      <button onClick={onToggle} aria-expanded={open} className="flex w-full items-start justify-between gap-4 p-6 text-left">
        <span>
          <span className={cx("label", open ? "text-spot" : "text-curtain")}>{e.kicker}</span>
          <span className="display mt-3 block text-2xl leading-tight">{e.name}</span>
        </span>
        <span className={cx("mt-1 grid size-8 shrink-0 place-items-center rounded-full border transition", open ? "rotate-45 border-paper/30" : "border-ink/20")} aria-hidden>+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}>
            <div className="px-6 pb-6">
              <p className="max-w-xl text-lg leading-relaxed text-paper/80">{e.body}</p>
              {e.note && <p className="mt-3 text-sm text-spot-2">{e.note}</p>}
              <a {...ext} href={e.href} className="mt-6 inline-flex items-center gap-2 rounded-full bg-spot px-5 py-3 font-medium text-ink transition hover:bg-spot-2">
                {e.cta} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

const Q = [
  { q: "Who are you right now?", key: "who", opts: [{ v: "student", l: "A student" }, { v: "pro", l: "A working professional" }, { v: "founder", l: "A founder or builder" }] },
  { q: "What matters most this month?", key: "goal", opts: [{ v: "speak", l: "Speaking without fear" }, { v: "career", l: "Growing my career" }, { v: "build", l: "Building something" }, { v: "belong", l: "Making real friends" }] },
  { q: "How much time can you give each week?", key: "time", opts: [{ v: "1", l: "1–2 hours" }, { v: "3", l: "3–5 hours" }, { v: "6", l: "6+ hours" }] },
] as const;
const LIGHT = new Set(["core", "inspire", "circle", "intl", "brand"]);
const HEAVY = new Set(["live", "blueprint", "startup", "mind", "theatre"]);

export function Finder() {
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const done = step >= Q.length;
  const picks = useMemo(() => {
    if (!done) return [];
    return ECOSYSTEMS.map((e) => {
      let s = 0;
      if (e.goals.includes(ans.goal as Goal)) s += 5;
      if (e.for.includes(ans.who as Eco["for"][number])) s += 3;
      if (ans.time === "1" && LIGHT.has(e.id)) s += 2;
      if (ans.time === "6" && HEAVY.has(e.id)) s += 2;
      if (ans.time === "3") s += 1;
      return { e, s };
    }).sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.e);
  }, [done, ans]);

  return (
    <section id="finder" aria-labelledby="finder-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={wrap}>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHead id="finder-title" act="Act II · Find your circle" title={<>Three questions. <em className="display-wonk text-spot">Your</em> circle.</>} intro="Not sure where to begin? Answer three quick questions and we'll point you to the initiatives that fit your week." />
          <div className="rounded-3xl border border-white/10 bg-ink-2 p-6 sm:p-9" aria-live="polite">
            <div className="mb-8 flex gap-2" aria-hidden>
              {Q.map((_, i) => <span key={i} className={cx("h-1 flex-1 rounded-full transition-colors duration-500", i < step ? "bg-spot" : "bg-white/10")} />)}
            </div>
            <AnimatePresence mode="wait">
              {!done ? (
                <motion.fieldset key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
                  <legend className="label text-dim">Question {step + 1} of {Q.length}</legend>
                  <p className="display mt-3 text-3xl">{Q[step].q}</p>
                  <div className="mt-7 grid gap-2">
                    {Q[step].opts.map((o) => (
                      <button key={o.v} onClick={() => { setAns({ ...ans, [Q[step].key]: o.v }); setStep(step + 1); }}
                        className="group flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-left text-lg transition hover:border-spot hover:bg-white/[.03]">
                        {o.l}<ArrowUpRight className="size-4 text-dim transition group-hover:rotate-45 group-hover:text-spot" aria-hidden />
                      </button>
                    ))}
                  </div>
                  {step > 0 && <button onClick={() => setStep(step - 1)} className="mt-5 text-sm text-dim hover:text-paper">← Back</button>}
                </motion.fieldset>
              ) : (
                <motion.div key="res" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="label text-spot">Your curated match</p>
                  <ol className="mt-5 space-y-3">
                    {picks.map((e, i) => (
                      <li key={e.id} className="flex items-start gap-4 rounded-2xl bg-white/[.04] p-5">
                        <span className="display text-3xl text-spot">{i + 1}</span>
                        <div className="min-w-0 flex-1">
                          <p className="display text-xl">{e.name}</p>
                          <p className="mt-1 text-sm text-dim">{e.body}</p>
                          <a {...ext} href={e.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-spot hover:underline">{e.cta} <ArrowUpRight className="size-3.5" aria-hidden /></a>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <button onClick={() => { setStep(0); setAns({}); }} className="mt-6 text-sm text-dim hover:text-paper">Start over</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveProjects() {
  return (
    <section aria-labelledby="live-title" className="relative overflow-hidden border-y border-white/10 py-24 sm:py-32">
      <div className={wrap}>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="label flex items-center gap-3 text-spot"><span className="h-px w-8 bg-spot" />Live projects · Pan-India</p>
            <h2 id="live-title" className="display mt-5 text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.95]">Hands-on work, <em className="display-wonk text-spot">beyond textbooks.</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-dim">Vetted, multidisciplinary student cohorts run structured on-ground assignments for real companies across Indian cities.</p>
            <div className="mt-10 rounded-2xl border border-white/10 p-6">
              <p className="label text-dim">Past project</p>
              <p className="display mt-2 text-3xl">Mystery Audit</p>
              <p className="mt-3 text-dim">Customer-experience evaluations, branch service-quality checks and compliance reporting, carried out across several cities by trained student observers.</p>
            </div>
          </div>
          <div aria-label="Cities where cohorts have worked" className="relative">
            <ul className="space-y-1">
              {CITIES.map((c, i) => (
                <Reveal key={c} delay={i * 0.06}>
                  <li className="group flex items-baseline justify-between border-b border-white/10 py-3">
                    <span className="display text-[clamp(2rem,5vw,3.6rem)] leading-none transition duration-500 group-hover:translate-x-2 group-hover:text-spot">{c}</span>
                    <span className="font-mono text-xs text-dim-2">0{i + 1}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

type Feed = { kind: "win" | "loss"; text: string };
export function Streak() {
  const [level, setLevel] = useState(-1);
  const [wins, setWins] = useState(0);
  const [paused, setPaused] = useState(false);
  const [feed, setFeed] = useState<Feed[]>([]);
  const max = level === LADDER.length - 1;
  const win = () => {
    const next = Math.min(LADDER.length - 1, level + 1);
    setWins(wins + 1); setPaused(false); setLevel(next);
    setFeed([{ kind: "win" as const, text: max ? "Another win. You're holding Gold 1, the top level." : paused ? `Win! Your streak resumes and you reach ${LADDER[next]}.` : `Win! You climb to ${LADDER[next]} and earn a verified certificate.` }, ...feed].slice(0, 4));
  };
  const lose = () => {
    setPaused(true);
    setFeed([{ kind: "loss" as const, text: level < 0 ? "A loss on your first try. Nothing to lose yet, so go again." : `A loss. Your level stays at ${LADDER[level]}: the streak pauses, it doesn't reset.` }, ...feed].slice(0, 4));
  };
  return (
    <section id="streak" aria-labelledby="streak-title" className="on-paper scroll-mt-16 bg-paper py-24 text-ink sm:py-32">
      <div className={wrap}>
        <SectionHead light id="streak-title" act="Act III · The streak ladder" title={<>Losing doesn't <em className="display-wonk text-curtain">reset</em> you.</>} intro="Win soft-skill competitions, fluency debates and showcases to climb from Bronze to Gold. Each level earns a certificate with a verification ID you can add to LinkedIn or a CV." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <ol className="flex flex-col-reverse gap-2" aria-label="Certificate levels, lowest first">
            {LADDER.map((l, i) => {
              const reached = i <= level;
              const tier = l.split(" ")[0];
              return (
                <li key={l} className={cx("relative flex items-center justify-between overflow-hidden rounded-2xl border px-5 py-4 transition-all duration-500", reached ? "border-ink bg-ink text-paper" : "border-ink/15", i === level && "scale-[1.02]")}
                  style={{ marginLeft: `${i * 4}%` }} aria-current={i === level ? "step" : undefined}>
                  <span className="flex items-center gap-3">
                    <span className={cx("size-3 rounded-full", tier === "Gold" ? "bg-spot" : tier === "Silver" ? "bg-[#c9c3b8]" : "bg-[#c27a45]")} />
                    <span className="display text-xl">{l}</span>
                    {i === LADDER.length - 1 && <span className="label text-dim">Max</span>}
                  </span>
                  {i === level && (paused ? <span className="label flex items-center gap-1.5 text-spot"><Pause className="size-3" aria-hidden />Paused</span> : <span className="label text-spot">You are here</span>)}
                </li>
              );
            })}
          </ol>
          <div className="flex flex-col rounded-3xl bg-ink p-7 text-paper sm:p-9">
            <div className="flex items-start justify-between">
              <div>
                <p className="label text-dim">Current level</p>
                <p className="display mt-2 text-4xl">{level < 0 ? "Newcomer" : LADDER[level]}</p>
              </div>
              <div className="text-right">
                <p className="label text-dim">Wins</p>
                <p className="display mt-2 text-4xl tabular-nums">{wins}</p>
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button onClick={win} className="inline-flex items-center justify-center gap-2 rounded-full bg-spot py-3.5 font-medium text-ink transition hover:bg-spot-2"><Trophy className="size-4" aria-hidden />Win a round</button>
              <button onClick={lose} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 font-medium transition hover:border-paper"><X className="size-4" aria-hidden />Lose a round</button>
            </div>
            <ul className="mt-7 space-y-2 text-sm" aria-live="polite">
              {feed.length === 0 && <li className="text-dim">Try it: win or lose a few rounds and watch what happens to your level.</li>}
              {feed.map((f, i) => (
                <motion.li key={feed.length - i + f.text} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1 - i * 0.2, y: 0 }} className="flex gap-2">
                  <span className={cx("mt-1.5 size-1.5 shrink-0 rounded-full", f.kind === "win" ? "bg-spot" : "bg-curtain")} />{f.text}
                </motion.li>
              ))}
            </ul>
            {level >= 0 && <button onClick={() => { setLevel(-1); setWins(0); setPaused(false); setFeed([]); }} className="mt-auto pt-6 text-left text-sm text-dim hover:text-paper">Reset the demo</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Showreel() {
  const items = SHOWREEL.map((id) => ECOSYSTEMS.find((e) => e.id === id)!).filter(Boolean);
  return (
    <section aria-labelledby="reel-title" className="overflow-hidden border-y border-white/10 bg-ink-2/50 py-24 sm:py-32">
      <div className={wrap}>
        <SectionHead id="reel-title" act="In motion" title={<>Real rooms, <em className="display-wonk text-spot">real people.</em></>} intro="Clips from InteractUp's own circles, talks and drives. Scroll sideways, then open any one to see the programme." />
      </div>
      <ul className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {items.map((e, i) => {
          const m = ecoMedia(e.id)!;
          return (
            <li key={e.id} className="w-[72vw] shrink-0 snap-start sm:w-[300px] lg:w-[340px]">
              <Reveal delay={0.05 * i}>
                <a href={`/programmes#eco-${e.id}`} className="press group relative block overflow-hidden rounded-3xl border border-white/10">
                  <MotionVideo poster={m.poster} src={m.video} label={`${e.name} clip from InteractUp`} className="aspect-[4/5] transition duration-700 group-hover:scale-[1.03]" />
                  <span className="absolute inset-x-0 bottom-0 p-6">
                    <span className="label text-spot-2">{e.kicker}</span>
                    <span className="display mt-2 flex items-center justify-between gap-3 text-3xl text-paper">{e.name}<ArrowUpRight className="size-5 shrink-0 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden /></span>
                  </span>
                </a>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
