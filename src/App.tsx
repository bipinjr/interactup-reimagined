import { useCallback, useEffect, useState, type ReactNode } from "react";
import Intro from "./components/Intro";
import { Playbook } from "./components/Book";
import { AnimatePresence, motion } from "motion/react";
import { CommandPalette, Hero, Marquee, Nav } from "./components/Top";
import { BoothSection, Ecosystems, Finder, LiveProjects, NowOnStage, Pathways, Showreel, Streak } from "./components/Middle";
import { EASE_OUT, ScrollProgress } from "./components/ui";
import { Bulletin, Campus, Committee, Encore, Footer, Gallery } from "./components/End";
import { Channels, Explore, NextPage, NotFound, PageHero } from "./pages";
import { PAGES, scrollToHash, useLinkInterceptor, usePath } from "./router";
import { useReducedMotion } from "./lib";

function Page({ path }: { path: string }): ReactNode {
  switch (path) {
    case "/":
      return (<><Hero /><Marquee /><NowOnStage /><Showreel /><Explore /><Playbook /><Pathways /><Encore /></>);
    case "/booth":
      return (<>
        <PageHero index="01 · Speaker booth" kicker="Speaker booth" title="Thirty seconds." accent="Your stage." intro="Pick a topic, press record and talk. The booth listens in your browser and tells you your pace, filler words and how well you stayed on topic. Then find the circle that fits you." />
        <BoothSection /><Finder /><NextPage current={path} />
      </>);
    case "/programmes":
      return (<>
        <PageHero index="02 · Programmes" kicker="Programmes" title="Thirteen ecosystems," accent="one roof." intro="Speaking circles, career tracks, live industry projects and global exchanges. Filter by what you came for, then climb the certificate streak ladder." />
        <div aria-hidden className="h-20 bg-paper sm:h-28" />
        <Ecosystems head={false} /><LiveProjects /><Streak /><NextPage current={path} />
      </>);
    case "/campus":
      return (<>
        <PageHero index="03 · For campuses" kicker="For campuses" title="Bring the stage" accent="to your college." intro="Official InteractUp College Chapters get competitions, research collaboration, live projects, internships and international delegations. Estimate an immersion trip below." />
        <Campus head={false} /><NextPage current={path} />
      </>);
    case "/gallery":
      return (<>
        <PageHero index="04 · Gallery" kicker="Gallery" title="Every week," accent="a new stage." intro="Leader talks, speaking battles and workshops from the community's recent seasons. Open any photo to see it full size." />
        <Gallery head={false} /><NextPage current={path} />
      </>);
    case "/committee":
      return (<>
        <PageHero index="05 · Committee" kicker="Committee" title="The people" accent="behind the curtain." intro="The student committee that runs the circles, battles and meetups across cities." />
        <Committee head={false} /><NextPage current={path} />
      </>);
    case "/contact":
      return (<>
        <PageHero index="06 · Contact" kicker="Contact" title="Come say" accent="hello." intro="InteractUp is free to join. Pick the channel that suits you, or read the answers to the questions people ask most." />
        <Channels /><Bulletin /><Encore />
      </>);
    default:
      return <NotFound />;
  }
}

export default function App() {
  const [search, setSearch] = useState(false);
  const path = usePath();
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const pageReady = useCallback(() => setReady(true), []);
  const [introGone, setIntroGone] = useState(false);
  const introDone = useCallback(() => setIntroGone(true), []);
  useLinkInterceptor();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (introGone && window.location.hash) setTimeout(() => scrollToHash(window.location.hash.slice(1), false), 80);
  }, [introGone]);

  useEffect(() => {
    document.title = PAGES.find((p) => p.path === path)?.title ?? "Page not found · InteractUp";
  }, [path]);

  const afterExit = () => {
    const h = window.location.hash.slice(1);
    if (h) scrollToHash(h, false);
    else window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-spot focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <ScrollProgress />
      <Nav onSearch={() => setSearch(true)} />
      <AnimatePresence>
        {!reduced && (
          <motion.div key={path} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-spot via-spot-2 to-spot"
            initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: 1, opacity: [1, 1, 0] }} transition={{ duration: 0.9, ease: EASE_OUT, opacity: { times: [0, 0.7, 1], duration: 0.9 } }} />
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait" onExitComplete={afterExit} initial={false}>
        <motion.main key={path} id="main"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transitionEnd: { transform: "none" } }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}>
          {ready && <Page path={path} />}
        </motion.main>
      </AnimatePresence>
      {ready && <Footer />}
      <div aria-hidden className="grain-layer" />
      <Intro onReady={pageReady} onDone={introDone} />
      <CommandPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
