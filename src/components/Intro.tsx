import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LOGO } from "../data";
import { cx } from "../lib";
import { EASE_OUT } from "./ui";

const WORD = "InteractUp".split("");
/** Entrance runs about 1.55s; the page mounts behind the intro once it settles, then the curtain lifts. */
const MOUNT_PAGE_MS = 1550;
const LIFT_MS = 1850;
const GATE_MAX_MS = 700;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

/** Wait for the fonts and the logo (capped) so nothing swaps mid-animation. */
function whenAssetsReady(): Promise<void> {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const logo = new Promise<void>((res) => {
    const img = new Image();
    img.onload = img.onerror = () => res();
    img.src = LOGO;
    img.decode?.().then(() => res(), () => res());
  });
  const cap = new Promise<void>((res) => window.setTimeout(res, GATE_MAX_MS));
  return Promise.race([Promise.all([fonts, logo]).then(() => undefined), cap]);
}

/** Logo intro that plays on every load or refresh, then lifts like a curtain onto a page that is already rendered. */
export default function Intro({ onReady, onDone }: { onReady: () => void; onDone: () => void }) {
  const [show, setShow] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [go, setGo] = useState(false);
  const [logoOk, setLogoOk] = useState(true);

  useEffect(() => {
    if (!show) { onReady(); onDone(); return; }
    document.documentElement.style.overflow = "hidden";
    let alive = true;
    const timers: number[] = [];
    whenAssetsReady().then(() => {
      if (!alive) return;
      document.getElementById("boot")?.remove();
      setGo(true);
      timers.push(window.setTimeout(onReady, MOUNT_PAGE_MS));
      timers.push(window.setTimeout(() => setShow(false), LIFT_MS));
    });
    return () => { alive = false; timers.forEach(clearTimeout); document.documentElement.style.overflow = ""; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const anim = go ? "in" : "out";

  return (
    <AnimatePresence onExitComplete={() => { document.documentElement.style.overflow = ""; onDone(); }}>
      {show && (
        <motion.div
          key="intro"
          role="presentation"
          aria-hidden
          className="fixed inset-0 z-[95] grid place-items-center overflow-hidden bg-ink will-change-transform"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: CURTAIN }}
        >
          <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,168,115,.18),transparent)]" />
          <motion.div className="relative flex flex-col items-center" initial="out" animate={anim} exit={{ y: 120, opacity: 0, transition: { duration: 0.6, ease: CURTAIN } }}>
            <div className="relative grid size-28 place-items-center">
              <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" aria-hidden>
                <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(212,168,115,.12)" strokeWidth="1" />
                <motion.circle cx="60" cy="60" r="56" fill="none" stroke="url(#introGold)" strokeWidth="1.5" strokeLinecap="round"
                  variants={{ out: { pathLength: 0 }, in: { pathLength: 1 } }} transition={{ duration: 1.25, ease: EASE_OUT }} />
                <defs>
                  <linearGradient id="introGold" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f7ead3" /><stop offset="50%" stopColor="#d4a873" /><stop offset="100%" stopColor="#8e6845" />
                  </linearGradient>
                </defs>
              </svg>
              <motion.div variants={{ out: { scale: 0.7, opacity: 0 }, in: { scale: 1, opacity: 1 } }} transition={{ delay: 0.15, duration: 0.9, ease: EASE_OUT }}
                className={cx("will-change-transform grid size-20 place-items-center overflow-hidden rounded-full shadow-[0_0_60px_-8px_rgba(212,168,115,.5)] ring-1 ring-spot/40", logoOk ? "bg-white" : "bg-ink-2")}>
                {logoOk
                  ? <img src={LOGO} alt="" className="size-[4.25rem] object-contain" onError={() => setLogoOk(false)} />
                  : <span className="display text-4xl text-spot">i</span>}
              </motion.div>
            </div>
            <p className="display mt-7 flex overflow-hidden text-5xl tracking-tight sm:text-6xl">
              {WORD.map((ch, i) => (
                <motion.span key={i} className={i >= 8 ? "gild display-wonk" : ""}
                  variants={{ out: { y: "110%" }, in: { y: "0%" } }} transition={{ delay: 0.3 + i * 0.035, duration: 0.85, ease: EASE_OUT }}
                  style={{ display: "inline-block" }}>
                  {ch}
                </motion.span>
              ))}
            </p>
            <motion.p className="label mt-4 text-dim" variants={{ out: { opacity: 0, y: 8 }, in: { opacity: 1, y: 0 } }} transition={{ delay: 0.7, duration: 0.8, ease: EASE_OUT }}>
              Step on stage
            </motion.p>
            <motion.div className="mt-6 h-px w-40 origin-left bg-gradient-to-r from-transparent via-spot to-transparent"
              variants={{ out: { scaleX: 0 }, in: { scaleX: 1 } }} transition={{ delay: 0.45, duration: 1.1, ease: EASE_OUT }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
