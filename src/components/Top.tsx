import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, BookOpen, Command, Globe, Menu, Search, Ticket, Users, X } from "lucide-react";
import { ECOSYSTEMS, FORMATS, LINKS, LOGO, PORTAL, STATS } from "../data";
import { cx, ext, useReducedMotion } from "../lib";
import StageCanvas from "./StageCanvas";
import { Img, SplitWords } from "./ui";

const NAV = [
  { href: "#booth", label: "Speaker booth" },
  { href: "#circles", label: "Circles" },
  { href: "#archive", label: "Archive" },
  { href: "#campus", label: "For campuses" },
  { href: "#company", label: "Committee" },
];

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("flex items-center gap-2.5", className)}>
      <Img src={LOGO} alt="" className="size-8 rounded-md object-contain" fallback={<span className="grid size-8 place-items-center rounded-md bg-spot font-display text-lg font-bold text-ink">i</span>} />
      <span className="font-display text-lg font-semibold tracking-tight">InteractUp</span>
    </span>
  );
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const NAV_IDS = NAV.map((n) => n.href.slice(1));

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_IDS);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cx("overflow-hidden border-b border-white/5 bg-ink-2/95 transition-all duration-500", scrolled ? "h-0 border-transparent" : "h-8")}>
        <p className="flex h-8 items-center justify-center gap-2.5 truncate px-4 font-mono text-[11px] tracking-wide">
          <span className="text-spot">InteractUp</span>
          <span className="text-dim-2" aria-hidden>·</span>
          <span className="text-paper/80">100% free to join</span>
          <span className="hidden text-dim-2 sm:inline" aria-hidden>·</span>
          <span className="hidden text-bronze sm:inline">Weekly speaking battles, circles and leader talks</span>
        </p>
      </div>
      <nav aria-label="Main" className={cx("glass mx-3 flex h-16 items-center gap-3 rounded-2xl pl-3 pr-2 transition-all duration-500 sm:mx-6 xl:mx-auto xl:max-w-6xl", scrolled ? "mt-2" : "mt-3")}>
        <a href="#top" aria-label="InteractUp home" className="flex items-center gap-3 rounded-xl py-1.5 pr-2">
          <Logo />
          <span className="hidden border-l border-white/10 pl-3 font-mono text-[10px] uppercase tracking-[0.28em] text-dim-2 xl:block">Step on stage</span>
        </a>
        <ul className="mx-auto hidden items-center gap-0.5 rounded-xl border border-white/5 bg-black/25 p-1 font-mono text-[12px] lg:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} aria-current={active === n.href.slice(1) ? "true" : undefined}
                className={cx("block rounded-lg px-3 py-1.5 transition", active === n.href.slice(1) ? "bg-white/10 text-paper shadow-[inset_0_0_0_1px_rgba(255,236,210,.08)]" : "text-dim hover:bg-white/5 hover:text-paper")}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <button onClick={onSearch} className="hidden items-center gap-2 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-dim transition hover:border-white/25 hover:text-paper sm:flex" aria-label="Search everything (Ctrl or Cmd + K)">
            <Search className="size-4" aria-hidden /> <span className="hidden md:inline">Find</span>
            <kbd className="flex items-center gap-0.5 rounded border border-white/10 px-1.5 font-mono text-[10px]"><Command className="size-3" aria-hidden />K</kbd>
          </button>
          <a {...ext} href={LINKS.whatsapp} className="hidden items-center gap-1.5 rounded-xl border border-spot-2/50 bg-ink px-4 py-2 text-sm font-medium text-paper shadow-[0_6px_20px_rgba(0,0,0,.6)] transition hover:bg-paper hover:text-ink sm:inline-flex">Join free <ArrowRight className="size-4" aria-hidden /></a>
          <button onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-xl border border-white/10 lg:hidden" aria-label="Open menu" aria-expanded={open}>
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col bg-ink px-6 py-5 lg:hidden">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-xl border border-white/10" aria-label="Close menu"><X className="size-5" aria-hidden /></button>
            </div>
            <ul className="mt-12 space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={n.href} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 py-2 text-4xl">
                    <span className="font-mono text-xs text-spot">0{i + 1}</span>{n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3">
              <button onClick={() => { setOpen(false); onSearch(); }} className="rounded-xl border border-white/15 py-3.5 text-dim">Find a programme or form</button>
              <a {...ext} href={LINKS.whatsapp} className="rounded-xl bg-paper py-3.5 text-center font-medium text-ink">Join free on WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Dial() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <a href="#booth" aria-label="Open the 30-second speaker booth" className="group relative mx-auto block aspect-square w-full max-w-[380px]">
      <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(212,168,115,.22),transparent_65%)] blur-2xl" aria-hidden />
      <div className="gild-ring absolute inset-0 rounded-full p-[9px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.95)]" aria-hidden>
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_50%_32%,#2c2018,#0e0906_72%)] shadow-[inset_0_0_0_1px_rgba(255,236,210,.14),inset_0_14px_40px_rgba(0,0,0,.85)]" />
      </div>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        {ticks.map((i) => {
          const major = i % 5 === 0;
          const a = (i / 60) * Math.PI * 2;
          const r1 = major ? 76 : 80, r2 = 84;
          return <line key={i} x1={100 + r1 * Math.sin(a)} y1={100 - r1 * Math.cos(a)} x2={100 + r2 * Math.sin(a)} y2={100 - r2 * Math.cos(a)} stroke="rgba(241,220,182,.55)" strokeWidth={major ? 1 : 0.5} />;
        })}
        <g className="origin-center animate-[spin_30s_linear_infinite]" style={{ transformBox: "view-box" }}>
          <circle cx="100" cy="16" r="2.2" fill="#f7ead3" />
          <circle cx="100" cy="16" r="6" fill="rgba(247,234,211,.25)" />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="label text-[10px] text-dim">Your first stage</span>
        <span className="display gild mt-3 text-7xl leading-none tabular-nums">0:30</span>
        <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em] text-dim-2">seconds · one topic</span>
        <span className="mt-6 flex items-center gap-2 rounded-full border border-spot/30 px-3 py-1 font-mono text-[11px] text-spot transition group-hover:border-spot group-hover:bg-spot/10">Step on stage <ArrowRight className="size-3.5" aria-hidden /></span>
      </div>
    </a>
  );
}

const SPEC = [
  ["Membership", "100% free"],
  ["Open to", "Students · Pros · Founders"],
  ["Formats", "JAM · Debate · Theatre"],
];

export function Hero() {
  const reduced = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -90]);
  const fade = useTransform(scrollY, [0, 600], [1, reduced ? 1 : 0.15]);
  const dialY = useTransform(scrollY, [0, 700], [0, reduced ? 0 : -40]);
  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <StageCanvas reduced={reduced} />
      <div aria-hidden className="beam pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(18,12,8,.85)_0%,rgba(18,12,8,.45)_45%,transparent_75%)]" />
      <motion.div style={{ y: lift, opacity: fade }} className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-14 px-5 pt-36 pb-12 sm:px-8 sm:pt-44 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} className="label flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-ember">InteractUp</span><span className="text-paper/70">presents · Global & pan-India</span>
          </motion.p>
          <h1 id="hero-title" className="display mt-6 text-[clamp(3rem,7.2vw,6.6rem)] leading-[0.92]">
            <span className="sr-only">You don't have to be great to start. But you have to start to be great.</span>
            <SplitWords text="You don't have to be great to start." className="block" delay={0.1} />
            <SplitWords text="But you have to start to be great." className="display-wonk block pb-2" wordClassName="gild pr-[0.06em]" delay={0.5} />
          </h1>
          <motion.div aria-hidden initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 0.8, ease }} className="mt-7 h-px w-16 origin-left bg-spot/80" />
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.9 }} className="mt-6 max-w-xl font-mono text-[12px] uppercase leading-loose tracking-[0.3em] text-paper/90">
            Beat stage fear. Speak impromptu. Lead with confidence.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9 }} className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            A 100% free public speaking and leadership community for students in every discipline, working professionals and founders. Beat stage fear, master impromptu speaking and debate, run live industry projects, and connect worldwide.
          </motion.p>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.9 }} className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/85">
            <li className="flex items-center gap-2"><Globe className="size-4 text-spot" aria-hidden />Global & pan-India</li>
            <li className="flex items-center gap-2"><Users className="size-4 text-spot" aria-hidden />6,000+ members</li>
            <li className="flex items-center gap-2"><Ticket className="size-4 text-spot" aria-hidden />Free, always</li>
          </motion.ul>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9 }} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#booth" className="press group inline-flex items-center gap-3 rounded-xl bg-paper px-6 py-3.5 font-medium text-ink shadow-[0_10px_30px_-10px_rgba(241,220,182,.45)] transition hover:bg-spot-2">
              Take the 30-second stage
              <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
            </a>
            <a {...ext} href={LINKS.whatsapp} className="press inline-flex items-center gap-2 rounded-xl border border-white/15 bg-ink-2/70 px-6 py-3.5 font-medium backdrop-blur transition hover:border-spot/60">
              Join the community <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </motion.div>
          <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.9 }} href="#circles" className="group mt-4 flex max-w-md items-center gap-4 rounded-xl border border-spot/25 bg-ink/40 px-4 py-3 backdrop-blur transition hover:border-spot/60">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-spot/30 text-spot"><BookOpen className="size-4" aria-hidden /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium">13 ecosystems, one roof</span>
              <span className="block truncate font-mono text-[11px] text-dim">Speaking · careers · startups · wellbeing · global</span>
            </span>
            <ArrowRight className="size-4 text-dim transition group-hover:translate-x-1 group-hover:text-spot" aria-hidden />
          </motion.a>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1.2, ease }} style={{ y: dialY }} className="hidden lg:block">
          <Dial />
          <dl className="mx-auto mt-10 max-w-[380px] divide-y divide-white/10 border-y border-white/10 font-mono text-[11px]">
            {SPEC.map(([k, v], i) => (
              <div key={k} className="flex items-center justify-between py-2.5">
                <dt className="uppercase tracking-[0.24em] text-dim-2">{k}</dt>
                <dd className={i === SPEC.length - 1 ? "text-spot" : "text-paper"}>{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </motion.div>
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 sm:px-8">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-dim">{s.label}</dt>
              <dd className="display text-5xl sm:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...FORMATS, ...FORMATS];
  return (
    <div className="relative overflow-hidden border-y border-spot/20 bg-ink-2 py-4 text-spot-2" aria-label="Formats we practise">
      <ul className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {items.map((f, i) => (
          <li key={i} aria-hidden={i >= FORMATS.length} className="display flex items-center gap-10 text-2xl italic">
            {f}<span className="not-italic text-bronze">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type Item = { group: string; label: string; hint: string; href: string; external: boolean };

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const items: Item[] = useMemo(() => [
    ...NAV.map((n) => ({ group: "Go to", label: n.label, hint: "Section", href: n.href, external: false })),
    { group: "Go to", label: "Find my circle quiz", hint: "Section", href: "#finder", external: false },
    { group: "Go to", label: "Certificate streak ladder", hint: "Section", href: "#streak", external: false },
    { group: "Go to", label: "Campus immersion estimator", hint: "Section", href: "#immersion", external: false },
    { group: "Go to", label: "FAQ", hint: "Section", href: "#faq", external: false },
    ...PORTAL.map((p) => ({ group: "Apply", label: p.name, hint: p.body, href: p.href, external: true })),
    ...ECOSYSTEMS.map((e) => ({ group: "Programmes", label: e.name, hint: e.kicker, href: `#eco-${e.id}`, external: false })),
    { group: "Follow", label: "LinkedIn", hint: "InteractUp on LinkedIn", href: LINKS.linkedin, external: true },
    { group: "Follow", label: "Instagram", hint: "@interactup", href: LINKS.instagram, external: true },
  ], []);
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? items.filter((i) => (i.label + " " + i.hint + " " + i.group).toLowerCase().includes(s)) : items;
  }, [q, items]);

  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  useEffect(() => setActive(0), [q]);

  const go = (i: Item) => {
    onClose();
    if (i.external) window.open(i.href, "_blank", "noopener,noreferrer");
    else setTimeout(() => document.querySelector(i.href)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div role="dialog" aria-modal="true" aria-label="Find anything" initial={{ y: 16, scale: 0.98 }} animate={{ y: 0, scale: 1 }} exit={{ y: 8, opacity: 0 }} transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-ink-2 shadow-2xl shadow-black/60"
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(list.length - 1, a + 1)); }
              else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
              else if (e.key === "Enter" && list[active]) { e.preventDefault(); go(list[active]); }
            }}>
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <Search className="size-5 text-dim" aria-hidden />
              <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search programmes, forms, sections…" aria-label="Search" aria-controls="palette-list" aria-activedescendant={list[active] ? `pal-${active}` : undefined}
                className="h-14 flex-1 bg-transparent text-paper outline-none placeholder:text-dim-2" />
              <kbd className="rounded border border-white/10 px-1.5 font-mono text-[10px] text-dim">ESC</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[52vh] overflow-y-auto p-2">
              {list.length === 0 && <li className="px-3 py-6 text-center text-dim">Nothing matches “{q}”.</li>}
              {list.map((i, idx) => (
                <li key={i.group + i.label} id={`pal-${idx}`} role="option" aria-selected={idx === active}>
                  <button onMouseEnter={() => setActive(idx)} onClick={() => go(i)} className={cx("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left", idx === active && "bg-white/5")}>
                    <span className="label w-20 shrink-0 text-dim-2">{i.group}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-paper">{i.label}</span>
                      <span className="block truncate text-xs text-dim">{i.hint}</span>
                    </span>
                    {i.external ? <ArrowUpRight className="size-4 text-dim" aria-hidden /> : <ArrowRight className="size-4 text-dim" aria-hidden />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
