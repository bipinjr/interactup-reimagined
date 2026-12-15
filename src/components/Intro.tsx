import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LOGO } from "../data";
import { cx } from "../lib";
import { EASE_OUT } from "./ui";

const WORD = "InteractUp".split("");
const HOLD_MS = 1650;

/** Logo intro that plays on every load or refresh, then lifts like a curtain. */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    if (!show) { onDone(); return; }
    document.documentElement.style.overflow = "hidden";
    const t = window.setTimeout(() => setShow(false), HOLD_MS);
    return () => { window.clearTimeout(t); document.documentElement.style.overflow = ""; };
  }, [show, onDone]);

  return (
    <AnimatePresence onExitComplete={() => { document.documentElement.style.overflow = ""; onDone(); }}>
      {show && (
        <motion.div
          key="intro"
          role="presentation"
          aria-hidden
          className="fixed inset-0 z-[95] grid place-items-center overflow-hidden bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,168,115,.18),transparent)]" />
          <motion.div className="relative flex flex-col items-center" exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.5, ease: EASE_OUT }}>
            <div className="relative grid size-28 place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(212,168,115,.12)" strokeWidth="1" />
                <motion.circle cx="60" cy="60" r="56" fill="none" stroke="url(#introGold)" strokeWidth="1.5" strokeLinecap="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, ease: EASE_OUT }} />
                <defs>
                  <linearGradient id="introGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f7ead3" /><stop offset="50%" stopColor="#d4a873" /><stop offset="100%" stopColor="#8e6845" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.div initial={{ scale: 0.6, opacity: 0, filter: "blur(8px)" }} animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }} transition={{ delay: 0.2, duration: 0.8, ease: EASE_OUT }}
                className={cx("grid size-20 place-items-center overflow-hidden rounded-full shadow-[0_0_60px_-8px_rgba(212,168,115,.5)] ring-1 ring-spot/40", logoOk ? "bg-white" : "bg-ink-2")}>
                {logoOk
                  ? <img src={LOGO} alt="" className="size-[4.25rem] object-contain" onError={() => setLogoOk(false)} />
                  : <span className="display text-4xl text-spot">i</span>}
              </motion.div>
            </div>
            <p className="display mt-7 flex overflow-hidden text-5xl tracking-tight sm:text-6xl">
              {WORD.map((ch, i) => (
                <motion.span key={i} className={i >= 8 ? "gild display-wonk" : ""}
                  initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ delay: 0.35 + i * 0.04, duration: 0.8, ease: EASE_OUT }}>
                  {ch}
                </motion.span>
              ))}
            </p>
            <motion.p className="label mt-4 text-dim" initial={{ opacity: 0, letterSpacing: "0.6em" }} animate={{ opacity: 1, letterSpacing: "0.32em" }} transition={{ delay: 0.75, duration: 0.9, ease: EASE_OUT }}>
              Step on stage
            </motion.p>
            <motion.div className="mt-6 h-px w-40 origin-left bg-gradient-to-r from-transparent via-spot to-transparent"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 1.1, ease: EASE_OUT }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
