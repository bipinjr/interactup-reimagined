# InteractUp, reimagined

[![CI](https://github.com/bipinjr/interactup-reimagined/actions/workflows/ci.yml/badge.svg)](https://github.com/bipinjr/interactup-reimagined/actions/workflows/ci.yml)
[![Live on Vercel](https://img.shields.io/badge/live-vercel-000?logo=vercel)](https://interactup-reimagined-eta.vercel.app)

**Live site:** https://interactup-reimagined-eta.vercel.app

A multi-page reimagination of [interactup.in](https://interactup.in), built for Round 1 (Website Reimagination Challenge) of the InteractUp Nexus National Hackathon. Every word, clip and photo comes from InteractUp's own site.

![Showreel section with InteractUp's own clips](docs/showreel.png)

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero, tonight's programme, the video showreel, page directory, pathways by audience |
| `/booth` | 30-second speaker booth with live pace and filler-word feedback, plus a programme finder |
| `/programmes` | 13 ecosystems with InteractUp's motion clips, live industry projects, certificate streak ladder |
| `/campus` | Campus chapters and the immersion cost estimator |
| `/gallery` | Leader talks, speaking battles and workshops, with a lightbox |
| `/committee` | The student committee |
| `/contact` | Community channels, application forms, FAQ |

## Highlights

- Real client-side routing with page transitions, an active nav indicator, deep links (`/programmes#eco-theatre`) and a 404 page
- InteractUp's own clips play only while in view and pause off screen, with posters as fallbacks
- Command palette on `Ctrl` / `Cmd` + `K`
- Motion uses transform and opacity only and respects `prefers-reduced-motion`
- Keyboard and screen-reader friendly: skip link, focus rings, labelled regions, `aria-current`

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · lucide-react · Vercel

## Project structure

```
src/
  App.tsx          page switcher, transitions, progress bar
  router.tsx       tiny history router, links, hash scrolling
  pages.tsx        page heroes, directory, contact channels, 404
  data.ts          all InteractUp content and media paths
  components/
    Top.tsx        nav, hero, command palette
    Middle.tsx     programme, showreel, ecosystems, live projects
    Booth.tsx      speaker booth
    End.tsx        gallery, campus, committee, FAQ, footer
    ui.tsx         shared pieces (reveal, images, video)
.github/workflows/ci.yml   lint, type-check and build on every push and PR
vercel.json                SPA rewrites so every route loads directly
```

## Run locally

```bash
npm ci
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## CI/CD

GitHub Actions lints, type-checks and builds every push to `main` and every pull request. Vercel serves the production build at the live URL; with the repository connected in Vercel, each push to `main` deploys to production and each pull request gets a preview link.

## Credits

Content, photos and clips belong to [InteractUp](https://interactup.in). Design and code by Bipin A (Team entry for the InteractUp Nexus National Hackathon).
