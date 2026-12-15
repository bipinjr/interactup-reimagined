import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, RotateCcw } from "lucide-react";
import { ECOSYSTEMS, FORMATS, LADDER, LINKS, NOW_ON_STAGE, PATHWAYS, PORTAL, STATS } from "../data";
import { cx, ext, useReducedMotion } from "../lib";
import { EASE_OUT, Reveal } from "./ui";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const FLIP_EASE = [0.645, 0.045, 0.355, 1] as const;

type Vol = { n: string; title: string; sub: string; leather: string; h: number; pages: ReactNode[] };

function H({ children }: { children: ReactNode }) {
  return <h3 className="display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-ink">{children}</h3>;
}
function Kicker({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-curtain">{children}</p>;
}
function In({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? ext : {})} className="group/l inline-flex items-center gap-1 border-b border-ink/25 font-medium text-ink transition hover:border-curtain hover:text-curtain">
      {children}{external ? <ArrowUpRight className="size-3.5" aria-hidden /> : <ArrowRight className="size-3.5 transition group-hover/l:translate-x-0.5" aria-hidden />}
    </a>
  );
}

const half = Math.ceil(FORMATS.length / 2);
const eco = [ECOSYSTEMS.slice(0, 5), ECOSYSTEMS.slice(5, 9), ECOSYSTEMS.slice(9)];
const portal = [PORTAL.slice(0, 3), PORTAL.slice(3, 6), PORTAL.slice(6)];

const BOOKS: Vol[] = [
  {
    n: "01", title: "Start here", sub: "Joining in three steps", leather: "#5b2416", h: 92,
    pages: [
      <>
        <Kicker>Book 01</Kicker>
        <H>Start here.</H>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">InteractUp is a 100% free public speaking and leadership community for students in every discipline, working professionals and founders.</p>
        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/15 pt-5">
          {STATS.slice(0, 4).map((s) => (
            <div key={s.label}><dd className="display text-3xl text-ink">{s.value}</dd><dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/55">{s.label}</dt></div>
          ))}
        </dl>
      </>,
      <>
        <Kicker>Three steps</Kicker>
        <H>Your first week.</H>
        <ol className="mt-5 space-y-5">
          {[
            ["Take the 30-second stage", "Speak on a random topic and see your pace and filler words.", "/booth", "Open the booth"],
            ["Join the community", "The main entry point. Talk, ask, and join weekend debates.", LINKS.whatsapp, "WhatsApp group"],
            ["Find your circle", "Answer a few questions and get matched to an ecosystem.", "/booth#finder", "Take the quiz"],
          ].map(([t, b, href, cta], i) => (
            <li key={t} className="grid grid-cols-[2rem_1fr] gap-2">
              <span className="display text-3xl leading-none text-curtain">{i + 1}</span>
              <span><span className="block font-medium text-ink">{t}</span><span className="mt-1 block text-sm leading-relaxed text-ink/70">{b}</span><span className="mt-1.5 block text-sm"><In href={href}>{cta}</In></span></span>
            </li>
          ))}
        </ol>
      </>,
      <>
        <Kicker>Who it's for</Kicker>
        <H>Three ways in.</H>
        <ul className="mt-5 space-y-4">
          {PATHWAYS.map((p) => (
            <li key={p.id} className="border-l-2 border-curtain/50 pl-4">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">{p.label}</span>
              <span className="display mt-0.5 block text-xl leading-snug text-ink">{p.title}</span>
            </li>
          ))}
        </ul>
      </>,
      <div className="flex h-full flex-col justify-center">
        <p className="display text-[clamp(1.5rem,2.4vw,2rem)] italic leading-snug text-ink">“You don't have to be great to start. But you have to start to be great.”</p>
        <div className="my-6 h-px w-16 bg-curtain/60" />
        <p className="text-sm leading-relaxed text-ink/70">Every circle, battle and leader talk has its own page.</p>
        <p className="mt-3 text-sm"><In href="/programmes">See all programmes</In></p>
      </div>,
    ],
  },
  {
    n: "02", title: "Formats", sub: "How we practise", leather: "#2d1f15", h: 100,
    pages: [
      <>
        <Kicker>Book 02</Kicker>
        <H>Ten formats, every week.</H>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">Circles, battles and showcases run on a rotating set of formats, from one-minute JAM rounds to full theatre pieces. Each one trains a different muscle.</p>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">Turn the page for the list</p>
      </>,
      <>
        <Kicker>Formats · 1 to {half}</Kicker>
        <ol className="mt-4 divide-y divide-ink/10">
          {FORMATS.slice(0, half).map((f, i) => (
            <li key={f} className="flex items-baseline gap-4 py-3"><span className="font-mono text-xs text-curtain">0{i + 1}</span><span className="display text-2xl text-ink">{f}</span></li>
          ))}
        </ol>
      </>,
      <>
        <Kicker>Formats · {half + 1} to {FORMATS.length}</Kicker>
        <ol className="mt-4 divide-y divide-ink/10">
          {FORMATS.slice(half).map((f, i) => (
            <li key={f} className="flex items-baseline gap-4 py-3"><span className="font-mono text-xs text-curtain">{String(half + i + 1).padStart(2, "0")}</span><span className="display text-2xl text-ink">{f}</span></li>
          ))}
        </ol>
      </>,
      <>
        <Kicker>On stage now</Kicker>
        <H>Pick a round.</H>
        <ul className="mt-4 space-y-4">
          {NOW_ON_STAGE.map((n) => (
            <li key={n.title}>
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">{n.tag}</span>
              <span className="mt-0.5 block font-medium leading-snug text-ink">{n.title}</span>
              <span className="mt-1 block text-sm"><In href={n.href}>{n.cta}</In></span>
            </li>
          ))}
        </ul>
      </>,
    ],
  },
  {
    n: "03", title: "Ecosystems", sub: "Thirteen rooms", leather: "#4a3220", h: 86,
    pages: [
      <>
        <Kicker>Book 03</Kicker>
        <H>Thirteen ecosystems, one roof.</H>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">Speaking circles, career tracks, live industry projects, startup groups, wellbeing circles and global exchanges. Open any name to jump to its programme.</p>
        <p className="mt-5 text-sm"><In href="/programmes">Filter all ecosystems</In></p>
      </>,
      ...eco.map((list, k) => (
        <ul key={k} className="space-y-3.5">
          {list.map((e) => (
            <li key={e.id}>
              <a href={`/programmes#eco-${e.id}`} className="group/e block">
                <span className="display block text-xl leading-tight text-ink transition group-hover/e:text-curtain">{e.name}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-ink/55">{e.kicker}</span>
              </a>
            </li>
          ))}
        </ul>
      )),
    ],
  },
  {
    n: "04", title: "The streak", sub: "Bronze to Gold", leather: "#6b3f1d", h: 96,
    pages: [
      <>
        <Kicker>Book 04</Kicker>
        <H>Losing doesn't reset you.</H>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">Win soft-skill competitions, fluency debates and showcases to climb from Bronze to Gold. Each level earns a certificate with a verification ID you can add to LinkedIn or a CV.</p>
      </>,
      <>
        <Kicker>The ladder</Kicker>
        <ol className="mt-4 flex flex-col-reverse gap-2">
          {LADDER.map((l, i) => {
            const tier = l.split(" ")[0];
            return (
              <li key={l} className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white/40 px-3 py-2" style={{ marginLeft: `${i * 5}%` }}>
                <span className={cx("size-2.5 rounded-full", tier === "Gold" ? "bg-spot" : tier === "Silver" ? "bg-[#b9b2a6]" : "bg-[#c27a45]")} />
                <span className="display text-lg text-ink">{l}</span>
              </li>
            );
          })}
        </ol>
      </>,
      <>
        <Kicker>The rules</Kicker>
        <H>Win to climb. Lose to pause.</H>
        <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/75">
          <li><span className="font-medium text-ink">A win</span> moves you up one level and earns a verified certificate.</li>
          <li><span className="font-medium text-ink">A loss</span> pauses your streak. Your level stays where it is.</li>
          <li><span className="font-medium text-ink">Gold 1</span> is the top. Keep winning to hold it.</li>
        </ul>
      </>,
      <div className="flex h-full flex-col justify-center">
        <H>Try the ladder.</H>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">Press win or lose on the programmes page and watch the streak move.</p>
        <p className="mt-4 text-sm"><In href="/programmes#streak">Open the streak ladder</In></p>
      </div>,
    ],
  },
  {
    n: "05", title: "Apply", sub: "Every form, one place", leather: "#3a2618", h: 90,
    pages: [
      <>
        <Kicker>Book 05</Kicker>
        <H>Every door, one place.</H>
        <p className="mt-4 text-[15px] leading-relaxed text-ink/75">Community links and application forms for every circle. Each one opens in a new tab.</p>
        <p className="mt-5 text-sm"><In href="/contact">All contact channels</In></p>
      </>,
      ...portal.map((list, k) => (
        <ul key={k} className="space-y-4">
          {list.map((p) => (
            <li key={p.name}>
              <span className="block font-medium leading-snug text-ink">{p.name}</span>
              <span className="mt-0.5 block text-sm leading-relaxed text-ink/65">{p.body}</span>
              <span className="mt-1 block text-sm"><In href={p.href}>Open</In></span>
            </li>
          ))}
        </ul>
      )),
    ],
  },
];

function Paper({ children, side, folio, vol }: { children?: ReactNode; side: "l" | "r"; folio?: number; vol: Vol }) {
  return (
    <div className={cx("absolute inset-0 overflow-hidden bg-[#f3eadb] text-ink", side === "l" ? "rounded-l-md" : "rounded-r-md")}>
      <div aria-hidden className={cx("pointer-events-none absolute inset-y-0 w-10", side === "l" ? "right-0 bg-gradient-to-l from-black/15 to-transparent" : "left-0 bg-gradient-to-r from-black/15 to-transparent")} />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_60%,rgba(120,80,40,.08))]" />
      {children !== undefined && (
        <div className="relative flex h-full flex-col px-[8%] pb-10 pt-[9%]">
          <p className="mb-4 flex justify-between font-mono text-[9px] uppercase tracking-[0.24em] text-ink/40"><span>InteractUp playbook</span><span>No. {vol.n}</span></p>
          <div className="min-h-0 flex-1">{children}</div>
          {folio !== undefined && <p className={cx("absolute bottom-4 font-mono text-[10px] text-ink/40", side === "l" ? "left-[8%]" : "right-[8%]")}>{folio}</p>}
        </div>
      )}
    </div>
  );
}

function Cover({ vol, onOpen }: { vol: Vol; onOpen?: () => void }) {
  return (
    <button type="button" onClick={onOpen} tabIndex={onOpen ? 0 : -1} aria-label={`Open book ${vol.n}, ${vol.title}`}
      className="absolute inset-0 overflow-hidden rounded-r-md text-left shadow-[inset_6px_0_10px_-4px_rgba(0,0,0,.6)]" style={{ background: `linear-gradient(135deg, ${vol.leather}, #140d08)` }}>
      <div aria-hidden className="absolute inset-0 opacity-30 mix-blend-overlay [background-image:url(&quot;data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='3'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>&quot;)]" />
      <div aria-hidden className="absolute inset-[6%] rounded-sm border border-spot/40" />
      <div aria-hidden className="absolute inset-[8%] rounded-sm border border-spot/15" />
      <div className="relative flex h-full flex-col items-center justify-center px-[14%] text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.34em] text-spot/80">InteractUp playbook</span>
        <span className="mt-6 grid size-16 place-items-center rounded-full border border-spot/50 font-mono text-sm tracking-widest text-spot">{vol.n}</span>
        <span className="display gild mt-6 text-[clamp(2rem,3.6vw,3rem)] leading-none">{vol.title}</span>
        <span className="display-wonk display mt-3 text-lg text-spot-2/80">{vol.sub}</span>
        {onOpen && <span className="mt-10 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-spot/80"><BookOpen className="size-3.5" aria-hidden />Tap to open</span>}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_40%,rgba(255,236,210,.08)_50%,transparent_60%)]" />
    </button>
  );
}

function Leaf({ front, back, dir, full }: { front: ReactNode; back: ReactNode; dir: 1 | -1; full: boolean }) {
  return (
    <motion.div className={cx("absolute inset-y-0 right-0 z-20", full ? "left-0" : "w-1/2")} style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
      initial={{ rotateY: dir > 0 ? 0 : -180 }} animate={{ rotateY: dir > 0 ? -180 : 0 }} transition={{ duration: 0.85, ease: FLIP_EASE }}>
      <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
        {front}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/30 to-transparent" initial={{ opacity: dir > 0 ? 0 : 0.6 }} animate={{ opacity: dir > 0 ? 0.6 : 0 }} transition={{ duration: 0.85, ease: FLIP_EASE }} />
      </div>
      <div className="absolute inset-0" style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>{back}</div>
    </motion.div>
  );
}

function useNarrow() {
  const [n, setN] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 767px)");
    const on = () => setN(m.matches);
    on(); m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return n;
}

function Book({ vol }: { vol: Vol }) {
  const reduced = useReducedMotion();
  const single = useNarrow();
  const pages = vol.pages;
  // Spread mode: s = -1 is the closed cover, s = k shows pages 2k and 2k+1.
  // Single mode: s = -1 is the cover, s = k shows page k.
  const max = single ? pages.length - 1 : Math.ceil(pages.length / 2) - 1;
  const [s, setS] = useState(-1);
  const [flip, setFlip] = useState<0 | 1 | -1>(0);
  useEffect(() => { setS(-1); setFlip(0); }, [single]);

  const page = (i: number, side: "l" | "r") => (i >= 0 && i < pages.length ? <Paper side={side} folio={i + 1} vol={vol}>{pages[i]}</Paper> : <Paper side={side} vol={vol} />);
  const go = useCallback((d: 1 | -1) => {
    if (flip) return;
    const t = s + d;
    if (t < -1 || t > max) return;
    if (reduced) { setS(t); return; }
    setFlip(d);
  }, [flip, s, max, reduced]);
  // Settle the page on a timer instead of the animation callback, which some browsers never fire.
  useEffect(() => {
    if (!flip) return;
    const t = window.setTimeout(() => { setS((x) => x + flip); setFlip(0); }, 880);
    return () => window.clearTimeout(t);
  }, [flip]);

  let left: ReactNode = null, right: ReactNode = null, leaf: ReactNode = null;
  if (single) {
    const at = (i: number) => (i < 0 ? <Cover vol={vol} onOpen={() => go(1)} /> : page(i, "r"));
    right = at(flip === 1 ? s + 1 : s);
    if (flip === 1) leaf = <Leaf full dir={1} front={at(s)} back={<Paper side="l" vol={vol} />} />;
    if (flip === -1) leaf = <Leaf full dir={-1} front={at(s - 1)} back={<Paper side="l" vol={vol} />} />;
  } else {
    const L = (k: number) => (k < 0 ? null : page(2 * k, "l"));
    const R = (k: number) => (k < 0 ? <Cover vol={vol} onOpen={() => go(1)} /> : page(2 * k + 1, "r"));
    left = L(flip === -1 ? s - 1 : s);
    right = R(flip === 1 ? s + 1 : s);
    if (flip === 1) leaf = <Leaf full={false} dir={1} front={R(s)} back={L(s + 1)} />;
    if (flip === -1) leaf = <Leaf full={false} dir={-1} front={R(s - 1)} back={L(s)} />;
  }
  const closed = s === -1 && flip === 0;
  const total = single ? pages.length : max + 1;
  const where = s < 0 ? "Cover" : single ? `Page ${s + 1} of ${total}` : `Pages ${2 * s + 1}–${Math.min(2 * s + 2, pages.length)} of ${pages.length}`;

  return (
    <div className="flex flex-col items-center"
      onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } }}>
      <motion.div className={cx("relative w-full", single ? "aspect-[3/4] max-w-[420px]" : "aspect-[3/2] max-w-[860px]")}
        style={{ perspective: 2400 }} animate={{ x: !single && s === -1 && flip !== 1 ? "-25%" : "0%" }} transition={{ duration: 0.8, ease: EASE_OUT }}>
        <div aria-hidden className={cx("absolute -bottom-6 h-8 rounded-[50%] bg-black/60 blur-2xl", single ? "inset-x-6" : closed ? "left-1/2 right-4" : "inset-x-4")} />
        <div className="relative size-full" style={{ transformStyle: "preserve-3d" }}>
          {!single && <div className={cx("absolute inset-y-0 left-0 w-1/2 transition-opacity duration-300", left ? "opacity-100" : "opacity-0")}>{left}</div>}
          <div className={cx("absolute inset-y-0 right-0", single ? "left-0" : "w-1/2")}>{right}</div>
          {!single && !closed && <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-black/20" />}
          {leaf}
        </div>
      </motion.div>
      <div className="mt-10 flex items-center gap-3">
        <button type="button" onClick={() => go(-1)} disabled={s === -1 || !!flip} aria-label="Previous page"
          className="press grid size-11 place-items-center rounded-full border border-white/15 text-paper transition hover:border-spot/60 disabled:opacity-30"><ArrowLeft className="size-4" aria-hidden /></button>
        <p className="min-w-[10.5rem] text-center font-mono text-[11px] uppercase tracking-[0.2em] text-dim" aria-live="polite">{where}</p>
        {s === max && !flip
          ? <button type="button" onClick={() => setS(-1)} aria-label="Close the book" className="press grid size-11 place-items-center rounded-full border border-spot/40 text-spot transition hover:border-spot"><RotateCcw className="size-4" aria-hidden /></button>
          : <button type="button" onClick={() => go(1)} disabled={!!flip} aria-label={s === -1 ? "Open the book" : "Next page"}
              className="press grid size-11 place-items-center rounded-full bg-paper text-ink transition hover:bg-spot-2 disabled:opacity-40"><ArrowRight className="size-4" aria-hidden /></button>}
      </div>
    </div>
  );
}

export function Playbook() {
  const [vol, setVol] = useState(0);
  const reduced = useReducedMotion();
  return (
    <section id="playbook" aria-labelledby="playbook-title" className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,168,115,.10),transparent)]" />
      <div className={wrap}>
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-5 flex items-center gap-3 text-spot"><span className="h-px w-8 bg-spot" />The playbook</p>
            <h2 id="playbook-title" className="display text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.95]">Five little books. <em className="display-wonk text-spot">Read them all.</em></h2>
          </div>
          <p className="max-w-sm text-lg text-dim">Pick a book from the shelf, open the cover and turn the pages. Everything you need for your first week, with arrow keys if you prefer.</p>
        </Reveal>
        <div className="grid items-center gap-14 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div>
            <div role="tablist" aria-label="Playbook books" className="relative flex h-[300px] items-end justify-center gap-2 px-2">
              {BOOKS.map((v, i) => {
                const on = i === vol;
                return (
                  <motion.button key={v.n} type="button" role="tab" aria-selected={on} aria-label={`Book ${v.n}: ${v.title}`} onClick={() => setVol(i)}
                    className="group relative flex w-[52px] flex-col items-center justify-between overflow-hidden rounded-[3px] py-3 text-spot shadow-[inset_-6px_0_10px_-6px_rgba(0,0,0,.7),inset_4px_0_6px_-4px_rgba(255,236,210,.15)]"
                    style={{ height: `${v.h}%`, background: `linear-gradient(90deg, ${v.leather}, #120c08 140%)` }}
                    animate={{ y: on ? -18 : 0, rotate: on ? -2 : 0 }} whileHover={reduced || on ? undefined : { y: -8 }} transition={{ type: "spring", stiffness: 380, damping: 28 }}>
                    <span aria-hidden className="absolute inset-x-1 top-2 h-px bg-spot/50" />
                    <span aria-hidden className="absolute inset-x-1 top-3.5 h-px bg-spot/30" />
                    <span className="relative mt-3 font-mono text-[11px]">{v.n}</span>
                    <span className="display relative text-lg tracking-wide [writing-mode:vertical-rl] rotate-180 text-spot-2">{v.title}</span>
                    <span aria-hidden className="relative size-2 rotate-45 border border-spot/60" />
                    <span aria-hidden className="absolute inset-x-1 bottom-3.5 h-px bg-spot/30" />
                    <span aria-hidden className="absolute inset-x-1 bottom-2 h-px bg-spot/50" />
                    {on && <motion.span layoutId="spine-glow" aria-hidden className="absolute inset-0 rounded-[3px] ring-1 ring-spot/70 shadow-[0_0_30px_-4px_rgba(212,168,115,.7)]" />}
                  </motion.button>
                );
              })}
            </div>
            <div aria-hidden className="mx-auto h-3 w-full max-w-[320px] rounded-sm bg-gradient-to-b from-[#5a3b22] to-[#2a1a0f] shadow-[0_14px_30px_-10px_rgba(0,0,0,.9)]" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={vol} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE_OUT }} className="mt-8 text-center lg:text-left">
                <p className="font-mono text-xs text-spot">Book {BOOKS[vol].n}</p>
                <p className="display mt-1 text-3xl">{BOOKS[vol].title}</p>
                <p className="mt-1 text-sm text-dim">{BOOKS[vol].sub} · {BOOKS[vol].pages.length} pages</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={vol} role="tabpanel" aria-label={`Book ${BOOKS[vol].n}: ${BOOKS[vol].title}`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, rotateX: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} exit={reduced ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.97 }}
              transition={{ duration: 0.55, ease: EASE_OUT }} style={{ transformPerspective: 1400 }}>
              <Book vol={BOOKS[vol]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
