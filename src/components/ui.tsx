import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { cx } from "../lib";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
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
