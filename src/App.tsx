import { useEffect, useState } from "react";
import { CommandPalette, Hero, Marquee, Nav } from "./components/Top";
import { BoothSection, Ecosystems, Finder, LiveProjects, NowOnStage, Pathways, Streak } from "./components/Middle";
import { ScrollProgress } from "./components/ui";
import { Bulletin, Campus, Committee, Encore, Footer, Gallery } from "./components/End";

export default function App() {
  const [search, setSearch] = useState(false);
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

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-spot focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
      <ScrollProgress />
      <Nav onSearch={() => setSearch(true)} />
      <main id="main" className="grain">
        <Hero />
        <Marquee />
        <NowOnStage />
        <BoothSection />
        <Pathways />
        <Ecosystems />
        <Finder />
        <LiveProjects />
        <Streak />
        <Gallery />
        <Campus />
        <Committee />
        <Bulletin />
        <Encore />
      </main>
      <Footer />
      <CommandPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}
