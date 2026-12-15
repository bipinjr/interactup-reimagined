import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Command, Menu, Search, X } from "lucide-react";
import { ECOSYSTEMS, FORMATS, LINKS, LOGO, PORTAL, STATS } from "../data";
import { cx, ext, useReducedMotion } from "../lib";
import StageCanvas from "./StageCanvas";
import { Img } from "./ui";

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

export function Nav({ onSearch }: { onSearch: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={cx("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "bg-ink/80 backdrop-blur-md border-b border-white/5" : "bg-transparent")}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" aria-label="InteractUp home"><Logo /></a>
        <ul className="ml-6 hidden items-center gap-6 text-sm text-dim lg:flex">
          {NAV.map((n) => (
            <li key={n.href}><a href={n.href} className="transition hover:text-paper">{n.label}</a></li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <button onClick={onSearch} className="hidden items-center gap-2 rounded-full border border-white/10 px-3.5 py-2 text-sm text-dim transition hover:border-white/30 hover:text-paper sm:flex" aria-label="Search everything (Ctrl or Cmd + K)">
            <Search className="size-4" aria-hidden /> Find anything
            <kbd className="ml-1 flex items-center gap-0.5 rounded border border-white/10 px-1.5 font-mono text-[10px]"><Command className="size-3" aria-hidden />K</kbd>
          </button>
          <a {...ext} href={LINKS.whatsapp} className="hidden rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink transition hover:bg-spot sm:inline-flex">Join free</a>
          <button onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full border border-white/10 lg:hidden" aria-label="Open menu" aria-expanded={open}>
            <Menu className="size-5" aria-hidden />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col bg-ink px-6 py-5 lg:hidden">
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full border border-white/10" aria-label="Close menu"><X className="size-5" aria-hidden /></button>
            </div>
            <ul className="mt-12 space-y-2">
              {NAV.map((n, i) => (
                <motion.li key={n.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                  <a href={n.href} onClick={() => setOpen(false)} className="display block py-2 text-4xl">{n.label}</a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto grid gap-3">
              <button onClick={() => { setOpen(false); onSearch(); }} className="rounded-full border border-white/15 py-3.5 text-dim">Find a programme or form</button>
              <a {...ext} href={LINKS.whatsapp} className="rounded-full bg-spot py-3.5 text-center font-medium text-ink">Join free on WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="top" aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <StageCanvas reduced={reduced} />
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pt-28 pb-10 sm:px-8 sm:pt-36">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} className="label flex items-center gap-3 text-spot">
          <span className="h-px w-8 bg-spot" /> Global & pan-India · 6,000+ members · 45+ campuses
        </motion.p>
        <h1 id="hero-title" className="display mt-6 max-w-5xl text-[clamp(2.8rem,8.4vw,7.6rem)] leading-[0.9]">
          <motion.span className="block" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>
            You don't have to be great to start.
          </motion.span>
          <motion.span className="display-wonk block italic text-spot" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            But you have to start to be great.
          </motion.span>
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.9 }} className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80">
          A 100% free public speaking and leadership community for students in every discipline, working professionals and founders. Beat stage fear, master impromptu speaking and debate, run live industry projects, and connect worldwide.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.9 }} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#booth" className="group inline-flex items-center gap-3 rounded-full bg-spot px-6 py-4 font-medium text-ink transition hover:bg-spot-2">
            Take the 30-second stage
            <ArrowRight className="size-5 transition group-hover:translate-x-1" aria-hidden />
          </a>
          <a {...ext} href={LINKS.whatsapp} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/40 px-6 py-4 font-medium backdrop-blur transition hover:border-paper">
            Join the community <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </motion.div>
        <p className="mt-6 hidden text-sm text-dim md:block">Move your cursor. The spotlight finds the people already in the room.</p>

        <dl className="mt-auto grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-dim">{s.label}</dt>
              <dd className="display text-4xl sm:text-5xl">{s.value}</dd>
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
    <div className="relative overflow-hidden bg-spot py-4 text-ink" aria-label="Formats we practise">
      <ul className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {items.map((f, i) => (
          <li key={i} aria-hidden={i >= FORMATS.length} className="display flex items-center gap-10 text-2xl italic">
            {f}<span className="text-curtain not-italic">✦</span>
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
