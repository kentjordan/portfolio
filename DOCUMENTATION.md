# Portfolio — Developer Documentation

Kent John Jordan's personal portfolio site, built with Next.js (App Router). This document covers how the project is organized, every route it serves, where the content lives, and how to make common changes.

_Last reviewed 2026-12-30 against Next.js 16.3.2._

## Contents

- [Overview](#overview)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Routes](#routes)
- [Content model](#content-model)
- [Common tasks](#common-tasks)
- [Styling](#styling)
- [Motion](#motion)
- [Logo and icons](#logo-and-icons)
- [Search engines](#search-engines)
- [Configuration](#configuration)
- [Known issues](#known-issues)

## Overview

- One long home page (hero, skills, featured work with the Machine Learning and Applied AI/ML groups, certificates and awards, experience, timeline, about, contact), a page for each of the 21 projects, and a page for each of the eight certificates and awards with a picture.
- **No backend.** There are no API routes, database, CMS, server actions or environment variables. All content is in the source, so changing it means editing code and redeploying.
- **Every page is static.** They're all prerendered by `npm run build`. Only ten small pieces run in the browser: the hero's Liquid Chrome background, the home page's bar and its phone menu, the glass behind every bar, the loading skeletons, the scroll trigger for animations, keyboard support for the timeline, the Copy email button, the Listen button and the binary search demo.
- Deployed on Vercel, with Node.js pinned to 24.x.

### Tech stack

| Concern | Library |
| --- | --- |
| Framework | Next.js 16.3.2, App Router |
| React | The React 19 canary bundled inside Next.js. `package.json` still lists `react@^18`, but App Router pages don't use that copy. |
| Language | TypeScript 5, `strict` mode |
| Styling | Tailwind CSS 3.4, with the design's own tokens in `tailwind.config.ts` |
| Class names | `clsx` and `tailwind-merge`, through `cn()` in `src/lib/utils.ts` |
| Animation | Plain CSS in `src/app/motion.css`, with one small script. No library. See [Motion](#motion). |
| Loading bar | `nextjs-toploader`: the bar across the top of the screen while a route loads |
| Link previews | `next/og` (`ImageResponse`) renders the Open Graph image at build time |
| Icons | The technology logos are SVG files in `src/assets/tech/`. `lucide-react` has the rest: the play and pause icons on the Listen button, the back arrow in the bar, the map pin in the hero, and the arrows in the timeline |
| Fonts | San Francisco on Apple devices. Inter everywhere else, through `next/font/google`. |

## Getting started

Use Node.js 24.x (pinned in `package.json` under `engines`; Vercel builds with it) and npm.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload on port 3000. |
| `npm run build` | Production build. Vercel runs this, and it fails on TypeScript errors. |
| `npm start` | Serves the production build. Run `npm run build` first. |
| `npm run lint` | **Broken.** It calls `next lint`, which Next.js 16 removed. Use the ESLint command below. |
| `npx eslint src --ext .ts,.tsx` | Lints the source. |
| `npx tsc --noEmit` | Type-checks without building. After deleting a route, run a build first: the old generated types in `.next/` still mention it. |

## Project structure

```text
src/
├── app/                        Routes (one folder per URL segment)
│   ├── layout.tsx              Root layout: font, loading bar, the page container, site title and link-preview metadata
│   ├── globals.css             Tailwind layers, shared classes (.btn, .glass, .hit…), container queries
│   ├── motion.css              Every animation, and what reduced motion turns off
│   ├── opengraph-image.tsx     The link-preview image: the portrait, with "Kent John Jordan" below it
│   ├── favicon.ico, icon.svg, apple-icon.png   The logo in browser tabs, search results and on phones
│   ├── robots.ts, sitemap.ts   /robots.txt and /sitemap.xml
│   ├── page.tsx                /              home page
│   ├── works/[id]/page.tsx     /works/:id     project page
│   ├── certs/[field]/page.tsx  /certs/:field  certificate and award scans
│   └── not-found.tsx           The 404 page
├── components/
│   ├── home-nav.tsx            The home page's floating bar, with the marker that follows the section being read (browser)
│   ├── home-menu.tsx           The bar's links on phones: a button, and the fullscreen menu it opens (browser)
│   ├── site-nav.tsx            PageNav, every other page's bar (one link back to where the page is listed on the home page), and the parts both bars share
│   ├── logo.tsx                The KJ mark, shown in both bars
│   ├── json-ld.tsx             Puts structured data in a page
│   ├── glass-surface.tsx       The glass behind a bar: bends the page at its edges, and switches between light and dark (browser)
│   ├── liquid-chrome.tsx       The moving metal behind the hero, from React Bits, with its license beside it (browser)
│   ├── scroll-motion.tsx       Starts each animation when it scrolls into view (browser)
│   ├── timeline-focus.tsx      Lets a keyboard travel along the 3D timeline (browser)
│   ├── lit-words.tsx           Text whose words light up as it scrolls in
│   ├── contact-footer.tsx      The end of the home page: email address and social links
│   ├── page-footer.tsx         The end of every other page: a large link to the next thing to see
│   ├── copy-email.tsx          Copy email button (browser)
│   ├── listen-button.tsx       Plays the recording (browser)
│   ├── skeleton-image.tsx      next/image with a gray skeleton until the picture loads. Every picture uses it. (browser)
│   ├── phone-frame.tsx         A phone drawn around an app screenshot
│   ├── python-code.tsx         Python code with colors, on project pages
│   ├── home/                   One component per home-page section, plus ai.tsx (two groups inside Work), timeline.tsx, card-styles.ts (what its cards share with Work's) and project-link.tsx ("View the project")
│   ├── demos/                  binary-search.tsx (browser), and the panel it sits in
│   └── illustrations/          Pictures for work with no screenshots: donuts, and line-chart.tsx (a small chart of a model's real output)
├── models/                     Content data, as plain arrays
│   ├── projects.ts             Every project with a page
│   ├── ml-from-scratch-code.ts The code shown on the Machine Learning from Scratch page
│   ├── certificates.ts         Every certificate page and its scans
│   └── timeline.ts             Everything on the home page's timeline
├── types/projects.d.ts         Project, Picture, Code
├── lib/
│   ├── contact.ts              Email address and social links
│   ├── site.ts                 The site's address
│   ├── structured-data.ts      What each page is about, for search engines
│   ├── timeline.ts             Reads the timeline's dates, and gives each entry its place and lane
│   ├── glass-map.ts            Draws the map that tells the glass which way to bend the page
│   ├── backdrop-tone.ts        Measures how bright the page is behind an element
│   └── utils.ts                cn()
├── assets/
│   ├── work/                   Every picture the pages use, one folder per project, plus the hero portrait
│   ├── certificates/           Certificate scans
│   ├── tech/                   Technology logos, with their sources and licenses in LICENSES.md
│   ├── logo/                   The logo as files, for use outside the site
│   ├── fonts/                  Inter for opengraph-image.tsx, and its license
│   ├── who-am-i.mp3            The recording
│   └── (everything else)       Original screenshots. Nothing imports them; see Known issues.
└── global.d.ts                 Lets TypeScript import *.png files
```

## Routes

| Route | File | Renders | Linked from |
| --- | --- | --- | --- |
| `/` | [src/app/page.tsx](src/app/page.tsx) | Home page | The logo in the bar on every other page |
| `/works/[id]` | [src/app/works/[id]/page.tsx](src/app/works/[id]/page.tsx) | One project | The home page, and "Next project" on the page before it |
| `/certs/[field]` | [src/app/certs/[field]/page.tsx](src/app/certs/[field]/page.tsx) | One certificate or award | The Certificates and awards section |

Both dynamic routes set `dynamicParams = false` and list their pages in `generateStaticParams`, so an unknown id returns a real 404 with the page from `not-found.tsx`. `next start` logs `NoFallbackError` when that happens. That's Next.js's own message, not a fault.

Each project and certificate page has its own title, description and canonical link, from `generateMetadata`. They don't set `openGraph`, because that would replace the shared link preview and its image.

**Redirects** (`next.config.js`) keep addresses from the previous site working:

| From | To | Kind |
| --- | --- | --- |
| `/contact` | `/#contact` | Permanent |
| `/works` | `/#work` | Permanent |
| `/portfolio` | `/#work` | Temporary |
| `/about` | `/#about` | Temporary |
| `/blogs` | `/` | Temporary |

The last three are temporary so those addresses can become real pages later. Browsers remember a permanent redirect.

### `/` — home

| Anchor | Component | Content |
| --- | --- | --- |
| `#top` | `home/hero.tsx` | Name, portrait, location and one-sentence introduction, over Liquid Chrome. The name sinks behind the portrait as the page scrolls. |
| (none) | `home/intro.tsx` | What Kent builds, and the technologies behind it, with their logos |
| `#work` | `home/work.tsx` | Featured work: Pahapos, LaSearch AI, wolab and Kleener in two columns, CLIEMB, Sent and COVID 19 Data Tracker in three, then the two groups below and the More projects list |
| `#ai` | `home/ai.tsx` | The next two groups together, inside `#work`. The bar's AI & ML link goes here. |
| `#machine-learning` | `home/ai.tsx` | Machine Learning, a group inside `#work`, in two rows of three: Digits Classification, Linear Regression Visualizer, ASL Letter Recognition; then Stock Price Forecasting, Autoencoders, Machine Learning from Scratch |
| `#applied-ai` | `home/ai.tsx` | Applied AI/ML, a group inside `#work`, in two rows of two: Sentiment Analysis and Legality; then donut counting and ScanDish. LaSearch AI is with the two-column cards above instead. |
| `#certificates` | `home/certificates.tsx` | Certificates and awards, with their scans, in three groups: Machine learning, Awards, and Graph data and generative AI. |
| `#experience` | `home/experience.tsx` | Work and education |
| `#timeline` | `home/timeline.tsx` | Everything with a date, from 2017 to now, as a road in 3D. See [Timeline](#timeline). |
| `#about` | `home/about.tsx` | How Kent works, and the Listen button |
| `#contact` | `contact-footer.tsx` | Email address, Copy email, social links |

### `/works/[id]` — project page

Projects appear in this order. "Next project" follows it and wraps around.

| `id` | Name | Live link |
| --- | --- | --- |
| `pahapos` | Pahapos | Website, App Store, Google Play |
| `wolab` | wolab | GitHub |
| `kleener` | Kleener | GitHub |
| `cliemb` | CLIEMB | None: no longer online |
| `go-explore` | Go Explore Batangas | None: no longer online |
| `ptd` | Peach Tree Designs | None: no longer online |
| `sent` | Sent | Yes |
| `kabsahi-cart` | Kabsahi Cart | Yes |
| `bs-visualizer` | Binary Search Visualizer | Yes |
| `calculator` | Calculator | Yes |
| `covid-tracker` | COVID 19 Data Tracker | None: an Android app |
| `lasearch` | LaSearch AI | None |
| `digits-classification` | Digits Classification | Yes |
| `lr-visualizer` | Linear Regression Visualizer | Yes |
| `asl-recognition` | ASL Letter Recognition | GitHub |
| `stock-forecasting` | Stock Price Forecasting | GitHub |
| `autoencoders` | Autoencoders | GitHub |
| `ml-from-scratch` | Machine Learning from Scratch | GitHub |
| `sentiment-analysis` | Sentiment Analysis | Yes |
| `legality` | Legality | Website, and its AI agent on GitHub |
| `scandish` | ScanDish | GitHub: the app and its API |

### `/certs/[field]` — certificates and awards

| `field` | Title | Scans |
| --- | --- | --- |
| `ml` | Machine Learning Specialization | The specialization and its three courses |
| `math-ml-ds` | Linear Algebra for Machine Learning and Data Science | One course |
| `nlp` | NLP with Classification and Vector Spaces | One course |
| `best-thesis` | Best Thesis, LaSearch AI | The award |
| `code-fest` | 1st Runner-Up, Code Fest | The award |
| `the-matrix` | 3rd Prize, “The Matrix” Coding Game | The award |
| `neo4j-fundamentals` | Neo4j Fundamentals | One course, with a link to verify it |
| `neo4j-graph-data-science` | Introduction to Neo4j Graph Data Science | One course, with a link to verify it |

"Next certificate" follows this order and wraps around. The awards used to share `/certs/others`, which now redirects to the home page's section.

## Content model

### Projects

`src/models/projects.ts` is an array of `Project` objects. Each field is described in [src/types/projects.d.ts](src/types/projects.d.ts). The ones that need care:

- **`id`** is the address. Changing one breaks links people have already shared.
- **`title`** is the page's title in browser tabs and search results: the name, then what it is. Google cuts titles at about 60 letters, and " | Kent John Jordan" takes 19.
- **`ground`** and **`ink`** are the page's top color and its text color. Keep at least 4.5:1 contrast between them.
- **`top`** is the large picture, or `"binary-search"` to show that demo instead.
- **`panel`**, on a picture, is for one too small to fill the page: it sits on a panel of that `color`, no wider than `width` pixels.
- **`code`** is Python to read on the page, each part with a link to its notebook. The first part starts open. The code in `ml-from-scratch-code.ts` is copied from the notebooks as it is, so if a notebook changes, copy it again instead of fixing it here.
- **`quote`** is a client's testimonial, word for word. Don't shorten or correct it here. It shows on the project's page only.

The home page's cards and its More projects list are written by hand in `work.tsx` and `ai.tsx`. A new project doesn't appear there on its own.

#### AI and machine learning projects

The small cards are `machineLearning` and `applied` in `home/ai.tsx`, and the pages are in `projects.ts` like any other. Except for the donuts, which are an illustration, every picture is something the project really made. All but the visualizer came from Kent's GitHub in January 2027. The notebook pictures are from [nbviewer](https://nbviewer.org), which shows each notebook as it was saved.

| Project | Pictures |
| --- | --- |
| Legality | The middle phone of `phones.png`, the prototype picture on [legality-ai.vercel.app](https://legality-ai.vercel.app). Its clock was changed from 12:30 to 9:41. The two phones beside it are left out because they hold filler text. Its page opens with the top of the site, and ends with two of its sections, captured in January 2027. |
| Stock Price Forecasting | The last chart in `rnn-stock-market.ipynb`: its own two lines, with larger labels around them. The dates are the days being predicted, which the notebook draws 29 trading days early. Don't replace it with a new run without saying so: six reruns all came out closer to the real price than this one. Its page also shows the notebook's price chart and the code for the model. |
| ASL Letter Recognition | `L_test.jpg` from the [ASL Alphabet](https://www.kaggle.com/datasets/grassknoted/asl-alphabet) dataset by Akash (GPL 2), with its blue border cut off, and the answer that the repo's `dev.pt` gives for it. Its page shows all 28 test photos with the model's answers, 26 of them right, from running `dev.pt` the way `api.py` does. It also shows the training code and the end of the training log in `dev.ipynb`. |
| Autoencoders | The model's last output in `cnn-autoencoder.ipynb`, without the chart's axes. Its page also shows the network's layers and the training code. |
| Machine Learning from Scratch | Drawn by `line-chart.tsx` from `logisticCost` in `home/ai.tsx`, the costs printed in `logistic_regression.ipynb`, one every 100 iterations. Its page also shows the data and the line from `linear_regression.ipynb`, drawn again at a larger size. |
| Linear Regression Visualizer | Its page shows the live app, captured in January 2027 with the points from Kent's two original screenshots in `src/assets/lr-visualizer/`. The lines came out the same, to within 0.01 in slope. |
| ScanDish | Screens captured from a web build of the app, with an iOS status bar added. The home and recipe screens come from a copy that skips signing in, because the app's Supabase project is gone. **The recipe is a sample**, written by Claude in January 2027 because no real one was saved; replace it if Kent finds one. The photo is [Chicken adobo](https://commons.wikimedia.org/wiki/File:Chicken_adobo.jpg) by dbgg1979 (CC BY 2.0), so keep its credit on the page. The logo is by Gian Aibo Chua Boyero, who is credited on the page. The cover, `cover.webp`, puts the logo beside a camera and the recipe screen. The home page's card shows the same cover in two pieces, `logo.webp` and `card-phones.webp`. The camera is a drawing of the iPhone's own, set to square, which is what the app opens to take a photo. Both phones show the same shot: the recipe screen crops the camera's photo to its middle, as the app does. If you change one, remake all of them. The training code and log are from `test.ipynb` in the API's repo. Don't show that notebook's score of 1.0: it was measured on the same photos that the model learned from. |

### Certificates

`src/models/certificates.ts` lists each page's title, introduction and scans. Titles, issuers and dates are the ones printed on the certificates. The home page's Certificates and awards section has its own short list, in `groups`, where a certificate with a `field` shows the first scan from that page and links to it. Each group is one row, and its `shape` is the proportions of its pictures. It trims the awards' scans a little, so the text under them lines up.

### Timeline

`src/models/timeline.ts` lists everything on the timeline, in any order. `src/lib/timeline.ts` sorts it and gives each entry its place. Both run when the site is built, so nothing is calculated in the browser.

- **A project with a page** is added as `project("its-id")`. Its name and dates come from `projects.ts`, so they're never written twice.
- **Dates** are written like `when` in `projects.ts`: "July 2023", "January to May 2024", "December 2023 to June 2024" or "December 2025 to present". Anything else stops the build with a message that names the date. A year without a month, like "2019" or "2017 to 2020", goes in the middle of that year.
- **Lanes.** Two things that happened in the same month are never in the same lane, so they run side by side. Each takes the free lane nearest the middle.
- **Distances.** A month is longer when more things start in it, which keeps the labels apart. So the road shows what overlapped, to the month, but a busy year is longer than a quiet one.
- **Every label is a link,** at Kent's request. Projects, certificates and awards go to their own pages. Schools and jobs go to Experience, and the two things without a page go to where the home page lists them. A project or certificate page that doesn't exist stops the build.

### Naming clients

Don't name the end clients of WrkPod, Stoop Studios or Kent's freelance work unless Kent says so. Describe them instead, as the Experience section does.

## Common tasks

### Add a project

1. Put its pictures in `src/assets/work/<id>/`. Sharp screens need twice the size a picture is shown at: about 2240px wide for the large one at the top, 1100px for the ones in pairs, and 660px for a phone screen. Use WebP, and start from the original capture, since enlarging a small one doesn't help.
2. Import them in `src/models/projects.ts` and add an entry where it belongs in the order:

   ```ts
   {
       id: "my-app",
       name: "My App",
       title: "My App, what it is in a few words",
       ground: "#131417",
       ink: "#f5f5f7",
       lead: "One sentence that says what it does.",
       when: "April 2027",
       kind: "Web app",
       stack: "Next.js, PostgreSQL",
       first: "A large opening sentence.",
       story: "A paragraph with the rest.",
       live: { href: "https://my-app.example.com" },
       top: { src: MyAppHome, alt: "What the picture shows" },
   },
   ```

   Write `when` like the dates of the others, because the [timeline](#timeline) reads it.

3. Link to it from the home page: add a row to `moreProjects` in `home/work.tsx`, or a card. Give a card the project's `id` as its own `id`, because the project page's back button goes to `/#<id>`.
4. Add `project("my-app")` to `src/models/timeline.ts`.
5. Open `/works/my-app` to check it.

### Add a certificate

1. Put the scan in `src/assets/certificates/`.
2. Add it to a page's `scans` in `src/models/certificates.ts`, or add a new page there. If the issuer has a page that proves it, put its address in `verify`.
3. In `groups` at the top of `home/certificates.tsx`, add the certificate to a group, or give an existing one its page's `field` so it shows the picture and becomes a link.
4. Add it to `src/models/timeline.ts` with its date.

The Databricks certificate shows the issuer's name instead of a picture, and isn't a link, because the repo has no picture of it.

### Edit other content

| What | Where |
| --- | --- |
| Name and introduction | `src/components/home/hero.tsx` |
| Portrait | `src/assets/work/portrait.webp`, a cleaned-up cutout of `src/assets/me.png`. The link preview uses the original. |
| Phone screenshots | `app-*.webp` in `src/assets/work/pahapos/`, `cliemb/` and `covid-tracker/`. Every one gets the same iOS status bar, drawn on: 9:41, full signal, Wi-Fi and battery. The Pahapos screens are cut from the captures in the Pahapos marketing project. |
| Services and technologies | `src/components/home/intro.tsx`. A new technology needs a logo in `src/assets/tech/`: add its source to `LICENSES.md` there, and check that it can be read at 22px. |
| Timeline | `src/models/timeline.ts`. Its colors are in `kinds` in `src/components/home/timeline.tsx`. |
| Jobs and education | `src/components/home/experience.tsx`, and their dates in `src/models/timeline.ts` too |
| Certificates and awards | `src/components/home/certificates.tsx` |
| About text | `src/components/home/about.tsx` |
| Recording | `src/assets/who-am-i.mp3`. Replace the file to change it; the button reads its length. It's the longer version of the About text, so the two don't need to match word for word. |
| Email address and social links | `src/lib/contact.ts` |
| Links in the bar and the phone menu | `links` in `src/components/home-nav.tsx`. Keep them in the page's order, with a section inside another after the one around it, or the marker picks the wrong one. Each needs a section with the same `id`, with `pt-anchor` so its heading clears the bar. |
| Site title and description | `metadata` in `src/app/layout.tsx` |
| Site address | `siteUrl` in `src/lib/site.ts`. If the site moves to another domain, change it there: link previews, canonical links, the sitemap and the structured data all use it. |
| Link preview | The image is `src/app/opengraph-image.tsx`; its title is `openGraph.title` in `src/app/layout.tsx`. Social networks load the image from the address in `src/lib/site.ts`. Facebook caches previews: after a deploy, paste the address into the [Sharing Debugger](https://developers.facebook.com/tools/debug/) and click "Scrape Again". |

## Styling

- **Tokens** are in `tailwind.config.ts`: colors, type sizes, side padding (`gutter`) and section spacing (`section`, `anchor`). One-off sizes from the design are written as arbitrary values, like `text-[21px]`.
- **Sizes follow the page container, not the window.** `layout.tsx` wraps every page in `.page`, a CSS size container. `cqw` is 1% of its width, and most large sizes are `clamp()`s of it.
- **Breakpoints** are container queries too. `narrow:` applies up to 640px and `tiny:` up to 359px. Most grids need neither, because they wrap on their own.
- **Rows that swipe.** Up to 640px wide, each row in Featured work, its Machine Learning and Applied AI/ML groups, and Certificates and awards scrolls sideways and stops at each item, with the next one showing at its side. `.swipe` in `globals.css` does it. Give the row `--edge`, the side padding of its section, and its items a `narrow:` width. Each row is its own element, so a new row needs its own wrapper.
- **Shared classes** in `globals.css`: `.btn` (pill buttons), `.card-link` (44px-tall text links), `.hit` (a 44px tap area around a short link), `.glass` (the bars, see [Glass](#glass)), `.phones` (the two phones on the Pahapos card), `.row` (an Experience row).
- **Focus ring.** Links and controls show a ring in `--focus`. Set that variable on a colored card where the default blue wouldn't show.
- **Loading bar.** For navigation in code, use `useRouter` from `nextjs-toploader/app`, because the one from `next/navigation` doesn't start the bar. `<Link>` and `<a>` need nothing.

### Skeletons

Use `SkeletonImage` instead of `next/image` for every picture. It takes the same props, and shows a gray skeleton with a light passing over it until the picture loads or fails. With reduced motion the skeleton is still. The technology logos are the exception: they're too small to need one.

- The skeleton is the background of the `<img>`, set by `[data-loading]` in `globals.css`, so the `<img>` needs a size before its picture arrives. `w-full`, or `h-full w-auto` in a box with a set height, both work. `max-h-full w-auto` doesn't: it's 0 by 0 until the picture loads.
- The light moves inside the SVG, not with `animation`, because many pictures already use that for their own motion.
- The hero's skeleton is the outline of the portrait. If you change the portrait, redraw the path in `globals.css`.
- Mark anything drawn over a picture `aria-hidden` and put it after the picture. It stays hidden until the picture is there.

### Liquid Chrome

`src/components/liquid-chrome.tsx` draws the moving metal behind the hero. It's [Liquid Chrome from React Bits](https://reactbits.dev/backgrounds/liquid-chrome), and needs WebGL 2 but no library. Without WebGL 2 the hero is plain black.

- Its license, MIT with the Commons Clause, allows using it in a website but not selling or sharing the component itself. Keep `liquid-chrome.license.md` next to it.
- One change from the original: with reduced motion it holds still instead of slowing down. It also stops when it's off screen or the tab is hidden.
- The hero shows it at 50% opacity. At that strength its brightest metal is mid gray, which keeps the white name above 3:1 contrast. Don't go over 55%.
- The fade over the portrait is as wide as the page, so it also hides the bottom of the metal.
- `--portrait` in `hero.tsx` sets the portrait's width, and the text below it is placed from that. It shrinks in short windows, so the buttons are on screen when the page opens.

### Phone menu

Up to 640px wide, the home page's bar shows the logo and a menu button. The button opens `home-menu.tsx`, a `<dialog>` over the whole screen.

- Its first row has the bar's exact measurements, so the logo and button don't move. If you change the bar's height or padding, change that row and the `clip-path` in `motion.css` too.
- The button shows a spinner until the page's code has loaded, because a tap does nothing before then.
- While it's open the page can't scroll. When a link closes it, the page jumps to the section first, behind the menu, and then the menu closes into the bar.
- `GlassSurface` doesn't check the page's brightness while a dialog is open. It checks again once the dialog closes.

### Glass

The floating bars are made of glass like Apple's. A bar has the `.glass` class, which holds its colors, and `<GlassSurface />` as its first child, which draws the glass behind the labels.

- **It turns light or dark by itself.** `GlassSurface` checks the page behind the bar as it scrolls and sets `data-tone`. Dark glass is only used when everything behind it is dark, because white labels can't be read over white. Use the `--glass-*` variables for anything inside a bar, so it changes too.
- **Only Chromium browsers bend the page at the edges.** Chrome, Edge and Brave can run an SVG filter on what's behind an element. Safari and Firefox can't, so they show plain frosted glass.
- **Reduced transparency** makes the bars solid.
- **Write `backdrop-filter` without `-webkit-`.** The build adds the prefix. If both are written, it drops the standard one and Chrome shows no blur.
- **Don't name a variable `glass`,** or after any other class in `globals.css`, like `road`. Tailwind reads `!glass` in the code as a class name, and the build fails with "Invalid empty selector".

## Motion

Each part of the page acts out what it describes: LaSearch AI's link to a page is highlighted, the donuts are boxed one at a time, the scan passes over Kleener. Prefer that to another fade when adding one.

`src/app/motion.css` holds all of it, in three groups:

| Kind | How to use it | Notes |
| --- | --- | --- |
| On load | `.enter`, with `--i` for order and `--after` for a delay | Plays once as the page opens |
| On arrival | `data-anim=''` on a container, then `.rise`, `.unmask` or a class of its own inside | `scroll-motion.tsx` sets the attribute to `wait` while it's below the screen, then to `play` once it arrives or is scrolled past |
| With the scroll | `.settle`, `.lit`, `.scene` with `.from-below` or `.from-right`, and the [parallax](#parallax) | Needs scroll-driven animations (Chrome, Edge, Safari 26). Other browsers show the finished state. |

- **Everything is visible by default.** Only the script hides things, and only while they're below the screen. If it doesn't run, nothing is missing.
- **Don't nest `data-anim`.** The outer one would hide and start what's inside the inner one.
- **A card that clips its content is a scroll container**, so `view()` inside it measures against the card and never moves. Put `.scene` on the card and use the `from-*` classes inside.
- **A `.swipe` row is a scroll container too,** on phones. There the row settles and sets the `--scene` its cards follow. What has `data-anim` inside a card plays once the card is swiped in.
- **Parallax moves with `translate`, everything else with `transform`,** so the two add up. An element with an arrival animation and a parallax one needs both named in one rule, like `[data-anim="play"] .rise.plane`, or the second replaces the first.
- **Reduced motion** turns off everything in the file. Links jump instead of scrolling, and the bar's marker moves without gliding.

### Parallax

The home page is a stack of planes at different depths. Everything passes its designed place at mid-screen, so a layout only has to be right once.

| Class | What it does |
| --- | --- |
| `.plane` with `--depth` | Drifts by `--depth` either way. More than 0 is near and runs ahead of the page (phones, app windows, art). Less than 0 is far and lags (headings, years). `.near` and `.far` set the usual depths. Inside a `.scene` it follows the card. |
| `.lag` with `--i` | Items side by side start staggered and line up by mid-screen |
| `.deck` on a section, `.under` on its content | The content slows down as it leaves, so the next section slides over it |
| `.uncovered` | The contact section, uncovered as the page lifts off it |
| `.behind`, `.ahead` | The hero's portrait and its text |

A picture that has to reach the bottom of its card needs to be taller than the card by at least its `--depth`, or a gap opens under it.

### The timeline's road

The section is 6 screens tall, and its stage stays in place while it scrolls by. That scroll moves `.road-world` toward the viewer, from 2017 to now.

- **There are two versions.** The flat one in `globals.css` is the default. The 3D one in `motion.css` replaces it where the browser can tie motion to the scroll, unless the visitor asks for reduced motion or the window is under 600px tall. Both use the same positions, so check both after a change.
- **To adjust it,** change the variables at the top of `.road` in `motion.css`: `--screens` for how long it takes, `--ahead` for how early labels appear, `--pitch` for the space between lanes. Tablets and phones, where the road is on the left, have their own values at the end of that part.
- **Labels fade out as they reach the viewer.** Past that point they'd be larger than their real size, and blurry.
- **A label that can't be seen can't be clicked,** because `reach` in `motion.css` turns clicks off until it has faded in. With a keyboard, `timeline-focus.tsx` travels to the label that gets the focus. The Skip button, in the bottom right corner, comes before the labels in the code, so a keyboard doesn't have to go through them all.
- **Each label has the color of its line,** at Kent's request. Keep new colors at 4.5:1 or more on black.

## Logo and icons

The logo is the letters KJ drawn as one shape: the K's leg runs on and becomes the J. The K is black or white, and the J is blue.

| File | Use |
| --- | --- |
| `src/components/logo.tsx` | The mark on the site. The K takes the text color. The J takes `--logo-accent`, which `.glass` switches between the two blues. |
| `src/app/icon.svg` | Browser tabs |
| `src/app/favicon.ico` | Older browsers and search results: 16, 32 and 48px |
| `src/app/apple-icon.png` | iPhone and iPad home screens, 180px. Its corners are square because iOS rounds them. |
| `src/assets/logo/mark-on-light.svg`, `mark-on-dark.svg` | The mark alone |
| `src/assets/logo/name-on-light.svg`, `name-on-dark.svg` | The mark with "Kent Jordan". The letters are outlines, so no font is needed. |
| `src/assets/logo/avatar.png` | 1024px square, for profile pictures |

The blue is `#0071ec` on light backgrounds and `#3f9eff` on dark ones. Nothing generates these files from each other, so a change to the drawing has to be made in each.

## Search engines

- **Titles and descriptions.** The home page's are in `layout.tsx`. A project's are its `title` and `lead`, and a certificate page's come from its `title` and `lead`. No two pages should have the same one.
- **Canonical links** tell search engines which address is the real one when a page can be reached at several, such as Vercel's own addresses for each deployment. A new page needs `alternates: { canonical: "/its-path" }`.
- **`/sitemap.xml`** lists the home page and every project and certificate page. New ones are added on their own; a new kind of page has to be added in `sitemap.ts`.
- **Structured data** (`src/lib/structured-data.ts`) says who Kent is, with the job, country, awards and profiles, and where each page sits. It repeats facts from the page, so update it when a job, award or country changes. Check it with the [Rich Results Test](https://search.google.com/test/rich-results).
- **The 404 page** is left out of search results by Next.js.

## Configuration

| File | Purpose |
| --- | --- |
| `next.config.js` | Redirects from the previous site's addresses |
| `tsconfig.json` | Strict TypeScript; `@/*` maps to `./src/*` |
| `tailwind.config.ts` | Design tokens and the `narrow:` and `tiny:` variants |
| `postcss.config.js` | Tailwind and Autoprefixer |
| `.eslintrc.json` | Extends `next/core-web-vitals` |
| `package.json` | `engines.node: "24.x"`, which Vercel builds with |

No environment variables are read anywhere, so there's no `.env` file to set up.

## Known issues

- **`npm run lint` is broken** (see [Getting started](#getting-started)), and `eslint-config-next` is still on 14.0.2. Pointing the script at `eslint src --ext .ts,.tsx` fixes the command.
- **`package.json` lists React 18** and `@types/react` 18, but the App Router runs the React 19 canary bundled with Next.js.
- **`README.md` is still the create-next-app boilerplate.**
- **Unused files.** The original screenshots and logos directly under `src/assets/` and in its older project folders aren't used (except `me.png`, in the link preview), but they're the sources for `src/assets/work/`, so they were kept. `public/next.svg` and `public/vercel.svg` are leftovers from the starter template. None of these are sent to visitors unless someone opens the two SVGs directly.
