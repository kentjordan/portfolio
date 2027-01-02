# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: hiring managers.** Recruiters and engineering leads deciding whether to interview Kent for a full-time or remote role. Their next step is an email about a job.

**Secondary: freelance clients.** Founders, small businesses and studios deciding whether to hire Kent for a project. Their next step is an email about it.

When the two audiences need different things, hiring managers come first.

## Product Purpose

The personal portfolio of Kent John Jordan, a Filipino full-stack developer and AI engineer based in Bacolod City, Philippines. The site says “Filipino” in the hero, the About section, the page title and the description, so people searching for a Filipino developer can find it (2027-01-01). All but the title also name the city (2027-01-02). It shows what Kent has built, studied and won, so a visitor can judge the work and decide to get in touch.

Success is an email from a hiring manager about a role or, second, from a client about a project.

## Positioning

Full-stack plus real ML/AI: Kent builds production web and mobile apps, and also builds and ships machine learning and AI work. Visitors should remember the combination, not either half alone.

Proof in the repo:

- **Full-stack:** Pahapos (a food delivery app Kent co-founded, live on the App Store and Google Play), wolab and Kleener (Mac apps, open on GitHub), CLIEMB (mobile app, clinic dashboard and real-time backend), Sent (a social app with real-time chat), and the current full-stack role at WrkPod Inc.
- **ML/AI:** LaSearch AI (an LLM with RAG that finds relevant thesis papers; Best Thesis, April 2026), the Digits Classification and Sentiment Analysis apps (models trained and shipped as live apps), a YOLOv11 donut counting model made for a client, and AI-powered products at WrkPod.

Quantitative finance is a stated interest. No quant project exists yet, so it can't be presented as experience.

## Operating Context

- A home page (hero, skills, featured work with the Machine Learning and Applied AI/ML groups, certificates and awards, experience, a 3D timeline from 2017 to now, about, contact) with a page for each project and for each certificate or award that has a picture.
- Contact is by email only, at the end of the home page (`/#contact`), one click from the bar at the top. It also links to GitHub, LinkedIn, Twitter and Facebook.
- Shared links show a preview image with the portrait and the name "Kent John Jordan".

## Capabilities and Constraints

- Next.js 16 (App Router), TypeScript and Tailwind CSS, deployed on Vercel with Node.js 24.x.
- No backend, CMS, database or environment variables. All content is in the source, so a content change is a code change and a redeploy.
- Projects live in `src/models/projects.ts` and certificates in `src/models/certificates.ts`. The home page's cards, jobs and awards are written in `src/components/home/`, and its timeline in `src/models/timeline.ts`.
- **End clients aren't named.** Kent decided on 2026-12-30 to describe the clients behind the WrkPod, Stoop Studios and freelance work, not name them, for example "a government energy efficiency department in Australia". WrkPod Inc. and Stoop Studios LLC themselves are named.
- `DOCUMENTATION.md` is the developer reference and lists known issues.

**Undecided:**

- Whether the site should say Kent is open to work. It currently shows the WrkPod role as ongoing and says nothing about availability.
- An accessibility standard to meet.

## Brand Commitments

Confirmed as must-keep in any future design work:

- **Name:** the site says "Kent John Jordan" everywhere (decided 2027-01-01). Testimonials keep the words the client used, and the logo file with the name still reads "Kent Jordan".
- **Hero background:** Liquid Chrome from React Bits, in black and white, at Kent's request (2027-01-01).
- **Portrait:** the hero photo, `src/assets/me.png`, stays central to how the site introduces Kent. The hero shows a cleaned-up cutout of it, `src/assets/work/portrait.webp`.
- **Voice recording:** `src/assets/who-am-i.mp3` stays available, on the "Hear the longer version" button in the About section. It is an older, longer telling of that text, so the two don't have to match word for word.
- **Voice:** casual, friendly and first person, but calm: short plain sentences and no emoji, as in "It started as a web app, so my office mates could order their lunch."
- **Testimonials:** quoted word for word and in full on project pages, including the Taglish. The home page may show one whole sentence.

## Visual Direction

Kent's own Apple-style design, built in December 2026: large tight headlines, black and white sections, one full-color card per project, and a floating glass bar. Kent asked for rich animation on top of it: each part of the page acts out what it describes. `tailwind.config.ts` holds its colors and sizes, `src/app/motion.css` its motion. Follow it unless Kent asks for a new one.

## Evidence on Hand

- **Projects with their own page (15), with screenshots:**
  - Thesis: LaSearch AI (group lead and technical side).
  - Startup: Pahapos.
  - Mac apps: wolab, Kleener.
  - Freelance: CLIEMB (whole system), Go Explore Batangas (backend and launch), Peach Tree Designs (CMS and backend for a US studio). None of the three is still online.
  - Personal: Sent, Kabsahi Cart (a concept, not client work), Binary Search Visualizer, Calculator, COVID 19 Data Tracker, Sentiment Analysis, Linear Regression Visualizer, Digits Classification. All but the COVID tracker have a live link.
- **Work shown without a page:** the donut counting model, VR Campus Explorer.
- **AI projects from Kent's GitHub, each with a page:** Legality, Stock Price Forecasting, ASL Letter Recognition, Autoencoders, Machine Learning from Scratch, ScanDish. Each page links to its code. The site's text gives no accuracy for them; the ASL page shows the scores in the notebook's own training log. ScanDish's logo was made by Gian Aibo Chua Boyero. Legality is a team's: its site lists Kent (CTO), Michael Perry (CEO) and Franz Dela Victoria (COO) as co-founders. Kent is the only committer on its AI agent, app and website.
- **Testimonials (2):** Maria De Castro (CLIEMB) and Joshua Yabyabin (Go Explore Batangas), in `src/models/projects.ts`.
- **Work:** Full-Stack Developer at WrkPod Inc., serving US-based Stoop Studios LLC, December 2025 to present. Freelance from July 2023 to August 2025.
- **School:** STI College Lipa, 2017 to 2020, and University of St. La Salle, 2021 to now (years confirmed by Kent on 2027-01-02).
- **Startup:** co-founded Pahapos. Kent built the web app and the merchant portal; co-founder Franz Dela Victoria developed the Flutter app; Michael Perry leads operations and marketing.
- **Awards, with scans:** Best Thesis (LaSearch AI, group lead), 1st Runner-Up at Code Fest, 3rd Prize in "The Matrix" Coding Game.
- **Certificates, with scans:** the full Machine Learning Specialization, and one course each from the Mathematics for ML and the NLP specializations, listed by course name. Also two Neo4j GraphAcademy courses, each with a link to verify it. The Databricks certificate has no picture in the repo.

**From Kent's design, with nothing in the repo to confirm them:** more than 90 Pahapos merchants, 90% average accuracy for the donut model, "hundreds of users" at WrkPod, coding since 2017, the freelance dates, and the Databricks certificate.

**Missing, and not to be invented:**

- Usage numbers, model accuracy or business results beyond the ones above.
- A testimonial from an employer or about ML/AI work.
- A real recipe made by ScanDish. The one on its card and page is a sample that Claude wrote at Kent's request, and the page says so.
- A résumé, and source code links on projects other than wolab, Kleener and the six AI projects above.

## Product Principles

1. **Hiring managers first.** When space or order is contested, answer an interviewer's questions before a client's.
2. **Show both halves.** Full-stack and ML/AI work should be visible together, each backed by a real project.
3. **Proof over claims.** Point to a shipped project, award or quote. Leave out anything the evidence above can't support.
4. **Credit exactly.** State Kent's part in shared work, and call concepts, coursework and single courses what they are.
5. **Sound like Kent.** Keep the friendly first-person voice, even in serious sections.
