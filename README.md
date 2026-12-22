# Surya Palanisamy — Portfolio

A fully animated, interactive portfolio website for **Surya Palanisamy**, Java Full Stack Developer (Chennai) — 5 years of Java 21, Spring Boot microservices, React, Kafka and PostgreSQL.

**Theme: keyboard + laptop.** Every keycap on the interactive keyboard is a skill with its technology icon (hover, tap, or type on your real keyboard), and a CSS-3D laptop opens and boots into the Projects section as you scroll.

## Highlights

- **Premium typography** — Space Grotesk headings, Plus Jakarta Sans body, JetBrains Mono for code/labels
- **Technology icons everywhere** — Devicon CDN icons on keycaps, skill panel, marquee, grouped complete-stack list inside the same Tech Stack section and project/experience tags, with text/emoji fallback if an icon fails
- **Animated project showcases** (pure CSS/SVG/JS recreations, no external images):
  - 🌊 **Ocean Tracking** — shipment-level milestone tracking from container pickup to container return, animated milestone timeline, vessel details, SVG route map with moving vessel, and Kafka milestone/vessel update feed
  - 📄 **Inquiry-to-Quote** — looping Inquiry → Draft → Sent → Approved workflow, quote line items with counting total
  - ⚡ **EVINDIA** — browser-frame mockup of [evindia.online](https://evindia.online) with animated budget/range finder sliders, EV cards and rotating EV news
- **Resume download** — buttons in the nav, hero and contact section (`Surya_Palanisamy_Resume.pdf`)
- **Preloader, typing roles, floating code window, Three.js particle background** (graceful fallback), GSAP ScrollTrigger reveals with IntersectionObserver fallback
- Fully responsive, `prefers-reduced-motion` respected, no build step

## Tech

Plain HTML, CSS and JavaScript. Libraries via CDN: [Three.js](https://threejs.org/), [GSAP](https://gsap.com/), [Devicon](https://devicon.dev/) icons. Fonts: Space Grotesk, Plus Jakarta Sans, JetBrains Mono.

## Run locally

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy (GitHub Pages)

Push to a GitHub repository, then **Settings → Pages** → source `main` branch (root). Live at `https://<username>.github.io/<repo>/`.

## Content

- Experience: Intemo Technologies (Dec 2023–present, Inquiry-to-Quote + Ocean Tracking), EVINDIA (Dec 2021–Dec 2023), BE Mechanical Engineering, Jeppiaar Engineering College (2017–2021)
- Projects: Ocean Tracking, Inquiry-to-Quote, [EVINDIA](https://evindia.online)
- Contact: +91 88709 55141 · suryaraju2412@gmail.com · [LinkedIn](https://www.linkedin.com/in/suryapalanisamy) · [GitHub](https://github.com/Surya241200)

Original code, written from scratch. Project visuals are animated recreations, not screenshots.

- Build tool: Gradle
- Photo: `surya.jpg` in animated hero portrait
