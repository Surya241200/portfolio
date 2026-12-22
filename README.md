# Surya Palanisamy — Portfolio

A fully animated, interactive portfolio website for **Surya Palanisamy**, Java Full Stack Developer (Chennai) — 5 years of Java 21, Spring Boot microservices, React, Kafka and PostgreSQL.

**Theme: keyboard + laptop.** Every keycap on the interactive 3D-feel keyboard is a skill (hover, tap, or type on your real keyboard), and a CSS-3D laptop opens and boots into the Projects section as you scroll.

## Highlights

- **Preloader** with boot animation
- **Hero** with typing roles, floating code window, animated gradient typography
- **Three.js particle background** with a wireframe icosahedron that reacts to the mouse (graceful fallback if WebGL/CDN is unavailable)
- **Interactive skill keyboard** — 12 keycaps (Java 21, Spring Boot, React, Kafka, PostgreSQL, TypeScript, Microservices, Spring Security, JPA/Hibernate, MongoDB, Node.js, Git); hover/click/physical-keyboard presses update a detail panel with animated proficiency bar
- **Scroll-driven laptop** — CSS 3D screen rotates open on scroll and "boots" into the project list
- **About** with animated counters, **experience timeline** with scroll-drawn progress line, **tilt project cards**, contact cards
- **GSAP + ScrollTrigger** reveal animations, with an IntersectionObserver fallback
- Fully responsive, `prefers-reduced-motion` respected, no build step

## Tech

Plain HTML, CSS and JavaScript. Libraries via CDN: [Three.js](https://threejs.org/) and [GSAP](https://gsap.com/). Fonts: Inter + JetBrains Mono.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy (GitHub Pages)

1. Push this folder to a GitHub repository.
2. In the repo, go to **Settings → Pages** and set the source to the `main` branch (root).
3. The site will be live at `https://<username>.github.io/<repo>/`.

## Content

- Experience: Intemo Technologies (Dec 2023–present, Inquiry-to-Quote team lead + Ocean Tracking), EVINDIA (Dec 2021–Dec 2023), BE Mechanical Engineering, Jeppiaar Engineering College (2017–2021)
- Projects: [QuoteFlow](https://github.com/Surya241200/quoteflow), Inquiry-to-Quote, Ocean Tracking, EVINDIA
- Contact: suryaraju2412@gmail.com · [LinkedIn](https://www.linkedin.com/in/suryapalanisamy) · [GitHub](https://github.com/Surya241200)

Original code, written from scratch.
