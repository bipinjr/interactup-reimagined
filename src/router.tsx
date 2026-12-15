import { useEffect, useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from "react";

const EVT = "iu:navigate";

/** Which page each in-page section lives on. */
export const SECTION_ROUTE: Record<string, string> = {
  top: "/", now: "/", pathways: "/",
  booth: "/booth", finder: "/booth",
  circles: "/programmes", live: "/programmes", streak: "/programmes",
  campus: "/campus", immersion: "/campus",
  archive: "/gallery",
  company: "/committee",
  faq: "/contact", contact: "/contact",
};

export const PAGES = [
  { path: "/", label: "Home", title: "InteractUp · Step on stage" },
  { path: "/booth", label: "Speaker booth", title: "Speaker booth · InteractUp" },
  { path: "/programmes", label: "Programmes", title: "Programmes · InteractUp" },
  { path: "/campus", label: "For campuses", title: "For campuses · InteractUp" },
  { path: "/gallery", label: "Gallery", title: "Gallery · InteractUp" },
  { path: "/committee", label: "Committee", title: "Committee · InteractUp" },
  { path: "/contact", label: "Contact", title: "Contact · InteractUp" },
] as const;

function clean(p: string) {
  const s = p.replace(/\/+$/, "") || "/";
  return PAGES.some((x) => x.path === s) ? s : "/404";
}

function subscribe(cb: () => void) {
  window.addEventListener("popstate", cb);
  window.addEventListener(EVT, cb);
  return () => { window.removeEventListener("popstate", cb); window.removeEventListener(EVT, cb); };
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => clean(window.location.pathname), () => "/");
}

export function scrollToHash(hash: string, smooth: boolean) {
  let tries = 0;
  const tick = () => {
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    else if (tries++ < 30) setTimeout(tick, 60);
  };
  tick();
}

/** Go to "/page", "/page#section" or "#section" (resolved to the page that holds it). */
export function goTo(href: string) {
  let [path, hash] = href.split("#");
  if (!path) {
    const onPage = hash && document.getElementById(hash);
    if (onPage) { onPage.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", "#" + hash); return; }
    path = hash?.startsWith("eco-") ? "/programmes" : SECTION_ROUTE[hash] ?? "/";
  }
  const same = clean(path) === clean(window.location.pathname);
  if (!same) {
    history.pushState(null, "", path + (hash ? "#" + hash : ""));
    window.dispatchEvent(new Event(EVT));
  } else if (hash) scrollToHash(hash, true);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Catches clicks on plain internal <a href="/..."> or "#..." anywhere in the app. */
export function useLinkInterceptor() {
  useEffect(() => {
    const on = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !(href.startsWith("/") || href.startsWith("#")) || href === "#") return;
      e.preventDefault();
      goTo(href);
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  }, []);
}

export function Link({ to, onClick, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a href={to} onClick={(e: MouseEvent<HTMLAnchorElement>) => onClick?.(e)} {...rest} />;
}
