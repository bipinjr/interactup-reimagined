import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Minus, Plus, X } from "lucide-react";
import { BULLETIN, CAMPUS_BENEFITS, COMMITTEE, FAQ, GALLERY, LINKS, PORTAL, type GalleryItem } from "../data";
import { cx, ext } from "../lib";
import { Img, Reveal, SectionHead } from "./ui";
import { Logo } from "./Top";
import { PAGES } from "../router";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";
const CATS = ["All", ...Array.from(new Set(GALLERY.map((g) => g.cat)))];

export function Gallery({ head = true }: { head?: boolean }) {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const items = cat === "All" ? GALLERY : GALLERY.filter((g) => g.cat === cat);
  const cur = open === null ? null : items[open];
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length));

  return (
    <section id="archive" aria-labelledby="archive-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={wrap}>
        {head ? <SectionHead id="archive-title" act="Act IV · The archive" title={<>Every week, <em className="display-wonk text-spot">a new stage.</em></>} intro="Leader talks, speaking battles and workshops from the community's recent seasons." /> : null}
        <div role="tablist" aria-label="Filter the archive" className="mb-8 flex flex-wrap gap-2">
          {CATS.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} onClick={() => { setCat(c); setOpen(null); }}
              className={cx("rounded-full border px-4 py-2 text-sm transition", cat === c ? "border-spot bg-spot text-ink" : "border-white/15 text-dim hover:border-paper hover:text-paper")}>
              {c}
            </button>
          ))}
        </div>
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <li key={g.title} className="mb-4 break-inside-avoid">
              <button onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-2xl bg-ink-3 text-left">
                <Img src={g.img} alt="" className={cx("w-full object-cover transition duration-700 group-hover:scale-[1.04]", i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]")}
                  fallback={<div className={cx("grid w-full place-items-center bg-gradient-to-br from-ink-3 to-ink-2", i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]")}><span className="display text-5xl text-spot/40">{g.title.charAt(0)}</span></div>} />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent transition duration-500 group-hover:via-ink/40" />
                <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5 transition duration-500 group-hover:ring-spot/40" />
                <span className="absolute inset-x-0 bottom-0 p-5 transition duration-500 ease-[cubic-bezier(.23,1,.32,1)] group-hover:-translate-y-1.5">
                  <span className="label text-spot">{g.cat}</span>
                  <span className="display mt-2 block text-xl leading-tight">{g.title}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {cur && <Lightbox g={cur} onClose={() => setOpen(null)} onStep={step} />}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({ g, onClose, onStep }: { g: GalleryItem; onClose: () => void; onStep: (d: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose, onStep]);
  return createPortal(
    <motion.div role="dialog" aria-modal="true" aria-label={g.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-ink/95 p-4" onClick={onClose}>
      <motion.div initial={{ y: 20, scale: 0.98 }} animate={{ y: 0, scale: 1 }} className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl bg-ink-2 md:grid-cols-[1.4fr_1fr]" onClick={(e) => e.stopPropagation()}>
        <Img src={g.img} alt={g.title} className="h-full max-h-[60vh] w-full object-contain bg-ink md:max-h-[80vh]" fallback={<div className="aspect-[4/3] bg-ink-3" />} />
        <div className="flex flex-col p-7">
          <p className="label text-spot">{g.cat}</p>
          <h3 className="display mt-3 text-3xl">{g.title}</h3>
          <p className="mt-4 text-dim">{g.body}</p>
          <div className="mt-auto flex items-center gap-2 pt-8">
            <button autoFocus onClick={() => onStep(-1)} aria-label="Previous" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-paper"><ChevronLeft className="size-5" /></button>
            <button onClick={() => onStep(1)} aria-label="Next" className="grid size-11 place-items-center rounded-full border border-white/15 hover:border-paper"><ChevronRight className="size-5" /></button>
            <button onClick={onClose} aria-label="Close" className="ml-auto grid size-11 place-items-center rounded-full bg-paper text-ink"><X className="size-5" /></button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  );
}

export function Campus({ head = true }: { head?: boolean }) {
  const [students, setStudents] = useState(40);
  const [days, setDays] = useState(4);
  const total = students * days * 3000;
  return (
    <section id="campus" aria-labelledby="campus-title" className="on-paper scroll-mt-16 bg-paper py-24 text-ink sm:py-32">
      <div className={wrap}>
        {head ? <SectionHead light id="campus-title" act="Act V · For campuses" title={<>Bring the stage <em className="display-wonk text-curtain">to your college.</em></>} intro="Official InteractUp College Chapters get competitions, research collaboration, live projects, internships and international delegations." /> : null}
        <ol className="grid gap-px overflow-hidden rounded-3xl border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPUS_BENEFITS.map((b, i) => (
            <li key={b.title} className={cx("flex flex-col bg-paper p-6 transition hover:bg-paper-2", i === 0 && "lg:col-span-2 lg:row-span-2 lg:p-9")}>
              <span className="font-mono text-xs text-ink/40">0{i + 1}</span>
              <span className="label mt-6 text-curtain">{b.tag}</span>
              <h3 className={cx("display mt-2 leading-tight", i === 0 ? "text-4xl" : "text-2xl")}>{b.title}</h3>
              <p className="mt-3 text-ink/70">{b.body}</p>
            </li>
          ))}
        </ol>

        <div id="immersion" className="mt-16 scroll-mt-24 grid gap-8 rounded-3xl bg-ink p-7 text-paper sm:p-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="label text-spot">Campus immersion · New Delhi Edition</p>
            <h3 className="display mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-tight">Plan an immersion for your batch.</h3>
            <p className="mt-4 max-w-md text-dim">Pick a group size and a length to see a rough budget. The final quote comes from the InteractUp team.</p>
            <a {...ext} href={LINKS.immersion} className="mt-8 inline-flex items-center gap-2 rounded-full bg-spot px-5 py-3 font-medium text-ink transition hover:bg-spot-2">See the immersion programme <ArrowUpRight className="size-4" aria-hidden /></a>
          </div>
          <div className="space-y-7">
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="students" className="label text-dim">Students</label>
                <span className="display text-3xl tabular-nums">{students}</span>
              </div>
              <input id="students" type="range" min={20} max={200} step={5} value={students} onChange={(e) => setStudents(+e.target.value)} className="mt-3 w-full accent-[#d4a873]" />
            </div>
            <fieldset>
              <legend className="label text-dim">Days</legend>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {[2, 4, 7].map((d) => (
                  <button key={d} onClick={() => setDays(d)} aria-pressed={days === d} className={cx("rounded-xl border py-3 transition", days === d ? "border-spot bg-spot text-ink" : "border-white/15 hover:border-paper")}>{d} days</button>
                ))}
              </div>
            </fieldset>
            <div className="border-t border-dashed border-white/15 pt-6" aria-live="polite">
              <p className="label text-dim">Indicative budget at ₹3,000 per student per day</p>
              <p className="display mt-2 text-5xl tabular-nums text-spot">₹{total.toLocaleString("en-IN")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Monogram({ name }: { name: string }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w.charAt(0)).join("").toUpperCase();
  return (
    <div className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#4a3a2a_0%,#231a14_55%,#15110e_100%)] transition duration-700 group-hover:scale-105">
      <div aria-hidden className="absolute inset-x-0 top-0 h-2/3 bg-[radial-gradient(40%_60%_at_50%_0%,rgba(226,182,116,0.28),transparent)]" />
      <div aria-hidden className="absolute inset-3 rounded-xl border border-spot/15" />
      <div className="relative grid size-28 place-items-center rounded-full border border-spot/40 bg-ink/40 shadow-[0_0_60px_-10px_rgba(226,182,116,0.45)] backdrop-blur-sm">
        <span className="display text-5xl tracking-wide text-spot">{initials}</span>
      </div>
      <span className="label absolute bottom-4 text-[10px] text-dim-2">InteractUp committee</span>
    </div>
  );
}

export function Committee({ head = true }: { head?: boolean }) {
  return (
    <section id="company" aria-labelledby="company-title" className="scroll-mt-16 py-24 sm:py-32">
      <div className={wrap}>
        {head ? <SectionHead id="company-title" act="Act VI · The company" title={<>The people <em className="display-wonk text-spot">behind the curtain.</em></>} intro="The student committee that runs the circles, battles and meetups." /> : null}
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          {COMMITTEE.map((m, i) => (
            <Reveal key={m.name} delay={(i % 5) * 0.05}>
              <li className="group">
                <div className={cx("relative overflow-hidden rounded-2xl bg-ink-3", i < 2 ? "ring-1 ring-spot/40" : "")}>
                  <Img src={m.img} alt={m.name} className="aspect-[4/5] w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    fallback={<Monogram name={m.name} />} />
                  {i < 2 && <span className="label absolute left-3 top-3 rounded-full bg-spot px-2.5 py-1 text-ink">{m.role}</span>}
                </div>
                <p className="display mt-4 text-xl">{m.name}</p>
                <p className="mt-1 text-sm text-dim">{m.line}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Bulletin() {
  const [faq, setFaq] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="on-paper scroll-mt-16 bg-paper py-24 text-ink sm:py-32">
      <div className={cx(wrap, "grid gap-16 lg:grid-cols-2")}>
        <div>
          <p className="label flex items-center gap-3 text-curtain"><span className="h-px w-8 bg-curtain" />Notice board</p>
          <h2 className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.95]">From the bulletin.</h2>
          <ul className="mt-10 space-y-3">
            {BULLETIN.map((b) => (
              <li key={b.title} className="rounded-2xl border border-ink/15 p-6 transition hover:border-ink">
                <div className="flex items-center justify-between"><span className="label text-curtain">{b.tag}</span><span className="font-mono text-xs text-ink/50">{b.date}</span></div>
                <h3 className="display mt-3 text-xl leading-snug">{b.title}</h3>
                <p className="mt-2 text-ink/70">{b.body}</p>
                {b.cta && <a {...ext} href={b.href} className="mt-4 inline-flex items-center gap-1.5 font-medium underline decoration-curtain decoration-2 underline-offset-4">{b.cta}<ArrowUpRight className="size-4" aria-hidden /></a>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label flex items-center gap-3 text-curtain"><span className="h-px w-8 bg-curtain" />Questions</p>
          <h2 id="faq-title" className="display mt-5 text-[clamp(2.2rem,4.6vw,3.8rem)] leading-[0.95]">Asked often.</h2>
          <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {FAQ.map((f, i) => (
              <div key={f.q}>
                <dt>
                  <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} aria-controls={`faq-${i}`} className="flex w-full items-start justify-between gap-6 py-6 text-left">
                    <span className="display text-xl leading-snug">{f.q}</span>
                    {faq === i ? <Minus className="mt-1 size-5 shrink-0" aria-hidden /> : <Plus className="mt-1 size-5 shrink-0" aria-hidden />}
                  </button>
                </dt>
                <AnimatePresence initial={false}>
                  {faq === i && (
                    <motion.dd id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="pb-6 text-ink/70">{f.a}</p>
                    </motion.dd>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Encore() {
  return (
    <section aria-labelledby="encore-title" className="relative overflow-hidden py-28 sm:py-40">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[120%] w-[70%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(212,168,115,.22),transparent_60%)]" />
      <div className={cx(wrap, "relative")}>
        <p className="label text-center text-spot">Encore</p>
        <h2 id="encore-title" className="display mx-auto mt-6 max-w-4xl text-center text-[clamp(2.8rem,8vw,7rem)] leading-[0.9]">The stage is <em className="display-wonk shine pr-[0.08em]">yours.</em></h2>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a {...ext} href={LINKS.whatsapp} className="inline-flex items-center gap-2 rounded-full bg-spot px-7 py-4 text-lg font-medium text-ink transition hover:bg-spot-2">Join free on WhatsApp <ArrowUpRight className="size-5" aria-hidden /></a>
          <a href="/booth" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-lg font-medium transition hover:border-paper">Try the booth first</a>
        </div>
        <div className="mt-24">
          <p className="label text-dim">Application portal</p>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {PORTAL.map((p) => (
              <li key={p.name}>
                <a {...ext} href={p.href} className="group flex h-full items-start justify-between gap-4 bg-ink p-6 transition hover:bg-ink-2">
                  <span><span className="display block text-lg">{p.name}</span><span className="mt-1 block text-sm text-dim">{p.body}</span></span>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-dim transition group-hover:rotate-45 group-hover:text-spot" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className={cx(wrap, "flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between")}>
        <Logo />
        <nav aria-label="Pages" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-dim">
          {PAGES.map((p) => <a key={p.path} href={p.path} className="transition hover:text-paper">{p.label}</a>)}
        </nav>
        <nav aria-label="Social" className="flex gap-6 text-sm text-dim">
          <a {...ext} href={LINKS.linkedin} className="hover:text-paper">LinkedIn</a>
          <a {...ext} href={LINKS.instagram} className="hover:text-paper">Instagram</a>
          <a {...ext} href={LINKS.whatsapp} className="hover:text-paper">WhatsApp</a>
          <a {...ext} href="https://interactup.in" className="hover:text-paper">interactup.in</a>
        </nav>
      </div>
      <p className={cx(wrap, "mt-8 text-xs text-dim-2")}>A reimagination of interactup.in for the InteractUp Nexus National Hackathon. Content and photos belong to InteractUp.</p>
    </footer>
  );
}
