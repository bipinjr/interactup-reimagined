import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useState, type ReactNode } from "react";
import { cx } from "../lib";

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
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
