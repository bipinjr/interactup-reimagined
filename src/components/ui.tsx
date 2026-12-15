import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "../lib";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ act, title, intro, light, id }: { act: string; title: ReactNode; intro?: ReactNode; light?: boolean; id?: string }) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-end">
      <div>
        <p className={cx("label mb-5 flex items-center gap-3", light ? "text-curtain" : "text-spot")}>
          <span className={cx("h-px w-8", light ? "bg-curtain" : "bg-spot")} />
          {act}
        </p>
        <h2 id={id} className="display text-[clamp(2.3rem,5.6vw,4.6rem)] leading-[0.95]">{title}</h2>
        <div aria-hidden className={cx("mt-6 h-px w-20", light ? "bg-curtain/40" : "hairline")} />
      </div>
      {intro && <p className={cx("max-w-md text-lg leading-relaxed md:justify-self-end", light ? "text-ink/70" : "text-dim")}>{intro}</p>}
    </Reveal>
  );
}

export function Img({ src, alt, className, fallback }: { src: string; alt: string; className?: string; fallback: ReactNode }) {
  const [broken, setBroken] = useState(!src);
  if (broken) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setBroken(true)}
    />
  );
}

export function SplitWords({ text, className, delay = 0, wordClassName }: { text: string; className?: string; delay?: number; wordClassName?: string }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
          <motion.span
            aria-hidden
            className={cx("inline-block will-change-transform", wordClassName)}
            initial={reduced ? false : { y: "108%", rotate: 4 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1.1, delay: delay + i * 0.055, ease: EASE_OUT }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && "\u00a0"}
        </span>
      ))}
    </span>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-bronze via-spot-2 to-spot" />;
}

/** Muted looping clip that only loads and plays while it is on screen. */
export function MotionVideo({ poster, src, label, className }: { poster: string; src: string; label: string; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || reduced || failed) return;
    // Load only while on screen and drop the file when it leaves, so phones never
    // hold more than the one or two clips in view in memory.
    const unload = () => { v.pause(); if (v.getAttribute("src")) { v.removeAttribute("src"); v.load(); } };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!v.getAttribute("src")) v.src = src; v.play().catch(() => {}); }
      else unload();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => { io.disconnect(); unload(); };
  }, [src, reduced, failed]);
  return (
    <div className={cx("relative overflow-hidden bg-ink-2", className)}>
      <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
      {!failed && <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-label={label} onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
    </div>
  );
}

const FLAP = "0123456789+₹,";
/** Split-flap style text: each character shuffles, then settles, when it scrolls into view. */
export function FlapText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = now - start;
        let settled = true;
        const out = text.split("").map((ch, i) => {
          if (ch === " " || t > 350 + i * 110) return ch;
          settled = false;
          return FLAP[Math.floor((t / 55 + i * 3) % FLAP.length)];
        }).join("");
        setShown(out);
        if (!settled) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [text, reduced]);
  return (
    <span ref={ref} className={cx("inline-flex gap-[0.04em]", className)}>
      <span className="sr-only">{text}</span>
      {shown.split("").map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-block min-w-[0.55em] text-center">
          {ch}
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-ink/70" />
        </span>
      ))}
    </span>
  );
}
