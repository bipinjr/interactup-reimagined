<div align="center">

<img src="docs/intro.gif" alt="The InteractUp logo intro, then the home page" width="820" />

# InteractUp, reimagined

**A multi-page, motion-rich reimagination of [interactup.in](https://interactup.in)**<br/>
Round 1 entry, Website Reimagination Challenge, InteractUp Nexus National Hackathon

### [Open the live site →](https://interactup-reimagined-eta.vercel.app)

[![CI](https://github.com/bipinjr/interactup-reimagined/actions/workflows/ci.yml/badge.svg)](https://github.com/bipinjr/interactup-reimagined/actions/workflows/ci.yml)
[![Live on Vercel](https://img.shields.io/badge/live-vercel-000?logo=vercel&logoColor=white)](https://interactup-reimagined-eta.vercel.app)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-animations-ff0088)

</div>

---

Every word, photo and clip on the site comes from InteractUp's own website. The design, layout, motion and interactive pieces are new.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-hero.jpg" alt="Home hero with the canvas audience" /><br/><sub><b>Home.</b> A canvas audience of about 6,000 seats, lit by a spotlight that follows the pointer.</sub></td>
    <td width="50%"><img src="docs/screenshots/home-stats.jpg" alt="Split-flap statistics" /><br/><sub><b>Stats.</b> Numbers flip in like a split-flap board as they scroll into view.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/playbook-shelf.jpg" alt="The Playbook bookshelf" /><br/><sub><b>The Playbook.</b> Five books on a shelf. Pick one to open it.</sub></td>
    <td><img src="docs/screenshots/playbook-open.jpg" alt="An open flip book" /><br/><sub><b>Flip book.</b> Pages turn in 3D with buttons or the arrow keys.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/showreel.jpg" alt="Showreel of InteractUp clips" /><br/><sub><b>Showreel.</b> InteractUp's own clips play only while on screen.</sub></td>
    <td><img src="docs/screenshots/booth.jpg" alt="The 30-second speaker booth" /><br/><sub><b>Speaker booth.</b> Speak for 30 seconds and get your pace and filler words back.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/finder.jpg" alt="Three-question programme finder" /><br/><sub><b>Finder.</b> Three questions point you to the right programme.</sub></td>
    <td><img src="docs/screenshots/programmes.jpg" alt="Programmes page" /><br/><sub><b>Programmes.</b> Thirteen ecosystems, live projects and the certificate streak.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/streak.jpg" alt="Streak ladder" /><br/><sub><b>Streak ladder.</b> Try a win or a loss and watch the ladder move.</sub></td>
    <td><img src="docs/screenshots/estimator.jpg" alt="Immersion cost estimator" /><br/><sub><b>Estimator.</b> Change days and group size to see the immersion budget.</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/gallery.jpg" alt="Gallery" /><br/><sub><b>Gallery.</b> Filter by category and open any photo in a lightbox.</sub></td>
    <td><img src="docs/screenshots/contact.jpg" alt="Contact page" /><br/><sub><b>Contact.</b> Community channels, every application form and the FAQ.</sub></td>
  </tr>
</table>

<div align="center">
<img src="docs/screenshots/phone-hero.jpg" alt="Home on a phone" width="260" />
&nbsp;&nbsp;
<img src="docs/screenshots/phone-playbook.jpg" alt="Flip book on a phone" width="260" />
<br/><sub>On a phone the flip book switches to one page at a time.</sub>
</div>

## Features

**Motion and feel**
- Logo intro that plays on every page load, then opens onto the page with a clip-path reveal
- Page transitions, a scroll progress bar and reveal-on-scroll sections
- Canvas audience in the home hero with a pointer-following spotlight
- Split-flap statistics and split-word headings

**Interactive pieces**
- **The Playbook:** five flip books (Start here, Formats, Ecosystems, The streak, Apply) with 3D page turns, arrow-key control and a single-page mode on phones
- **30-second speaker booth:** uses the browser's speech recognition to report words per minute and filler words
- **Programme finder:** three questions, one recommendation
- **Thirteen ecosystems** with InteractUp's own motion clips, plus live industry projects
- **Certificate streak ladder** with a win or lose demo
- **Immersion estimator** that updates the budget as you change the inputs
- **Gallery** with category filters and a keyboard-friendly lightbox
- **Command palette** on `Ctrl` / `Cmd` + `K` to jump anywhere

**Built properly**
- Real client-side routing with deep links such as `/programmes#streak` and a 404 page
- Videos play only while in view and pause off screen, with posters as fallbacks
- Animations use transform and opacity and respect `prefers-reduced-motion` (the intro is skipped)
- Skip link, focus rings, labelled regions and `aria-current` in the nav

## Pages

| Route | What's there |
| --- | --- |
| `/` | Hero, stats, tonight's programme, showreel, page directory, the Playbook, pathways by audience |
| `/booth` | 30-second speaker booth and the programme finder |
| `/programmes` | 13 ecosystems, live industry projects, certificate streak ladder |
| `/campus` | Campus chapters and the immersion estimator |
| `/gallery` | Leader talks, speaking battles and workshops, with a lightbox |
| `/committee` | The student committee |
| `/contact` | Community channels, application forms, FAQ |

## Tech stack

![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite_8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0f172a?logo=tailwindcss&logoColor=38bdf8)
![Motion](https://img.shields.io/badge/Motion-111?logo=framer&logoColor=white)
![Lucide](https://img.shields.io/badge/lucide--react-icons-f56565)
![oxlint](https://img.shields.io/badge/oxlint-lint-2b2b2b)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088ff?logo=githubactions&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000?logo=vercel&logoColor=white)

## Project structure

```
src/
  App.tsx              page switcher, transitions, progress bar
  router.tsx           small history router, links, hash scrolling, Ctrl/Cmd+K
  pages.tsx            page heroes, directory, contact channels, 404
  data.ts              all InteractUp content and media paths
  lib.ts               shared hooks (reduced motion and more)
  components/
    Intro.tsx          logo intro on every load
    Top.tsx            nav, hero, marquee, command palette
    StageCanvas.tsx    canvas audience and spotlight
    Book.tsx           the Playbook flip books
    Booth.tsx          30-second speaker booth
    Middle.tsx         programme, showreel, ecosystems, finder, projects, streak
    End.tsx            gallery, campus, committee, FAQ, footer
    ui.tsx             reveal, images, video, split-flap text
docs/                  README images
.github/workflows/ci.yml   lint, type-check and build
vercel.json                SPA rewrites so every route loads directly
```

## CI/CD

```mermaid
flowchart LR
  A[Push or pull request] --> B[GitHub Actions]
  B --> C[npm ci]
  C --> D[oxlint]
  D --> E[TypeScript check]
  E --> F[Vite build]
  F --> G[Build artifact]
  A -->|main branch| H[Vercel production build]
  H --> I[interactup-reimagined-eta.vercel.app]
```

GitHub Actions lints, type-checks and builds every push to `main` and every pull request, and keeps the build as an artifact for seven days. Production is built by Vercel from the `main` branch.

## Run locally

Needs Node 22 or newer.

```bash
git clone https://github.com/bipinjr/interactup-reimagined.git
cd interactup-reimagined
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build
```

## Credits and licences

- **Content:** all text, photos and video clips belong to [InteractUp](https://interactup.in) and are used here only for this hackathon entry.
- **Fonts:** Cormorant Garamond, Inter Tight and JetBrains Mono, self-hosted through Fontsource under the SIL Open Font License.
- **Libraries:** React, Vite, Tailwind CSS, Motion, lucide-react and oxlint under MIT or ISC licences, and TypeScript under Apache 2.0.
- **Design and code:** Bipin A, for the InteractUp Nexus National Hackathon.
