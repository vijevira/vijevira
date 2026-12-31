---
title: "2026: Built with AI - Year in Review"
description: "Interactive Spotify Wrapped–style developer year in review showcasing 17 personal projects shipped in 2026, git commit heatmap, and 3D prompt-flip cards"
pubDate: "2026-12-11"
updatedDate: "2026-12-21"
tags: ["HTML", "CSS", "JavaScript", "Cloudflare Pages", "Responsive Design", "Accessibility", "AI"]
heroImage: "/projects-2026-review.svg"
---

## 📌 Overview

**2026: Built with AI** is a self-contained static interactive landing page built for Handshake's 2026 Year in Review challenge. Styled like *"Spotify Wrapped for a developer"*, it walks visitors through 17 personal projects shipped in 2026 — featuring an animated stats hero, a monthly Git commit heatmap, 7 deep-dive project cards connected by a `git log` timeline rail, and a compact showcase of 10 additional builds.

👉 Experience it live: [2026.vijevira.in](https://2026.vijevira.in) *(and [year-in-review-2026.pages.dev](https://year-in-review-2026.pages.dev))*

---

## ✨ Features

- **Zero Frameworks, Zero Trackers** — Built purely with semantic HTML, modular CSS (`css/styles.css`), and vanilla JavaScript (`js/main.js`) with no external fonts, libraries, or analytics.
- **3D Prompt-Flip Cards** — Every highlight card flips in 3D via tap, click, or keyboard (`Enter`/`Space`, full `aria-pressed` & focus management) to reveal the original AI prompt that started the project — plus a dedicated [Chhakkadi rules walkthrough](https://2026.vijevira.in/chhakkadi-rules.html).
- **Mobile-First Scroll Snap** — Full-viewport `100svh` snap sections tested across `360×640` through `1440×900`, `overflow: clip` wheel safety, `prefers-reduced-motion` support, and LinkedIn Open Graph preview cards.

---

## 🛠️ Tech Stack

- **Frontend:** Vanilla HTML5, CSS3 (Grid, 3D Transforms, Scroll Snap), Vanilla JS
- **Hosting:** Cloudflare Pages (`year-in-review-2026`)
