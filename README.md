<div align="center">

<!-- Animated Hero Banner (Void Black · Deep Navy · Ice Blue · Particle Wave) -->
<a href="https://kishorek-portfolio.vercel.app/">
  <img src="./.github/assets/hero-banner.svg" alt="Kishore Kumar — Personal Portfolio" width="100%" />
</a>

<br/><br/>

<p>
  <strong>An interactive personal portfolio engineered with pixel-sampled particle physics, bidirectional kinetic typography, and a dark navy &amp; ice-blue visual system.</strong>
</p>

<br/>

<!-- Primary Action Badges (Matched to Website Palette: #071426 / #5fd1db / #040a16) -->
<a href="https://kishorek-portfolio.vercel.app/">
  <img src="https://img.shields.io/badge/LIVE%20DEMO-VISIT%20PORTFOLIO-5fd1db?style=for-the-badge&labelColor=071426&logo=vercel&logoColor=5fd1db" alt="Live Demo"/>
</a>
&nbsp;
<a href="https://github.com/Kishore22101/kishore-portfolio/stargazers">
  <img src="https://img.shields.io/github/stars/Kishore22101/kishore-portfolio?style=for-the-badge&color=5fd1db&labelColor=071426&logo=github&logoColor=5fd1db" alt="GitHub Stars"/>
</a>
&nbsp;
<img src="https://img.shields.io/badge/LICENSE-MIT-98f0f6?style=for-the-badge&labelColor=071426" alt="MIT License"/>

<br/><br/>

<!-- Tech Stack Badges -->
<img src="https://img.shields.io/badge/React-18.3-071426?style=flat-square&logo=react&logoColor=5fd1db&labelColor=040a16" alt="React 18"/>
&nbsp;
<img src="https://img.shields.io/badge/Framer%20Motion-12-071426?style=flat-square&logo=framer&logoColor=98f0f6&labelColor=040a16" alt="Framer Motion 12"/>
&nbsp;
<img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-071426?style=flat-square&logo=tailwindcss&logoColor=5fd1db&labelColor=040a16" alt="Tailwind CSS 3"/>
&nbsp;
<img src="https://img.shields.io/badge/Canvas%20API-Particles-071426?style=flat-square&logo=html5&logoColor=5fd1db&labelColor=040a16" alt="HTML5 Canvas"/>
&nbsp;
<img src="https://img.shields.io/badge/Deployed%20on-Vercel-071426?style=flat-square&logo=vercel&logoColor=e8f1fa&labelColor=040a16" alt="Deployed on Vercel"/>

</div>

<br/>

<img src="./.github/assets/wave-divider.svg" alt="" width="100%" />

## Preview

<div align="center">
  <a href="https://kishorek-portfolio.vercel.app/">
    <img src="./public/assets/og-preview.jpg" alt="Kishore Kumar — Personal Portfolio Preview" width="92%" />
  </a>
  <br/>
  <sub>Live deployment at <a href="https://kishorek-portfolio.vercel.app/"><strong>kishorek-portfolio.vercel.app</strong></a></sub>
</div>

<br/>

<img src="./.github/assets/wave-divider.svg" alt="" width="100%" />

## Overview

A modern personal portfolio presenting my background, education, internships, featured projects, and certifications. Rebuilt around a sharp **void-black (`#02050b`), deep-navy (`#071426`), ice-blue (`#5fd1db`), and steel-gray (`#8fa5ba`)** visual language with responsive particle canvases and scroll-reactive typography.

Every motion detail is tuned for both **scroll-down and scroll-up** exploration, while respecting `prefers-reduced-motion` for accessibility.

---

## Key Features & Motion Architecture

| Feature | Implementation |
|---|---|
| **Interactive Particle Portrait** | Fixed HTML5 `<canvas>` pixel-samples `/assets/kishore.png` into thousands of ice-blue particles with load-in swirl, subtle ambient dust, scroll dispersion/fade, and gentle cursor repulsion (without distracting glow flares) |
| **3D Perspective Particle Wave** | Real-time undulating cyan terrain mesh above the Contact section echoing depth and motion |
| **Bidirectional Kinetic Typography** | Custom `useBidirectionalInView` hook + word-grouped `KineticWordReveal`, `KineticHeading`, and `KineticTextLine` animations that replay smoothly on both **scroll down and scroll up** |
| **Animated Masthead** | Monumental condensed `KISHORE KUMAR` wordmark with staggered letter entrance, slow ice-blue sheen shimmer (`mastheadShimmer`), subtle hover lift, and velocity-reactive scroll skew |
| **Top Scroll Progress Hairline** | Fixed `2px` glowing cyan indicator synced via Framer Motion `useScroll` + `useSpring` |
| **Multi-Depth Parallax Frames** | Collage imagery layered with `ScrollParallaxFrame` depth offsets in the Internships section |
| **Portal Detail Modals** | Projects & Certificates open via React `createPortal` (`z-[120]`) with body scroll lock, pinned close buttons, and internal scrolling |
| **Serverless Contact Form** | Zero-backend submission powered by FormSubmit AJAX |
| **Social Preview & SEO** | Full OpenGraph, Twitter `summary_large_image`, canonical URL, Schema.org `Person` JSON-LD, and custom `1376x768` share card |
| **Reduced Motion Ready** | Honors `prefers-reduced-motion` across CSS animations, smooth scrolling, and Framer Motion |

<br/>

<img src="./.github/assets/wave-divider.svg" alt="" width="100%" />

## Site Architecture

```text
/  (Home)         →  Particle Portrait canvas, animated KISHORE KUMAR masthead, intro & CTAs
├── About         →  About Me, Education (Final Year), Core Stack, Focus Areas & Workflows
├── Certificates  →  10 verified certifications with scroll-rotating KK. stamp & portal modal
├── Internships   →  5 industry internships with interactive selector & parallax visual collage
├── Projects      →  4 featured showcases (incl. EatzUp live demo) with portal detail lightbox
└── Contact       →  Particle Wave horizon, GitHub, LinkedIn, Email, Instagram & FormSubmit form
```

---

## Featured Work Highlights

| Project | Domain | Links |
|---|---|---|
| **EatzUp — Food Delivery** | Full Stack · MERN · JWT · PDF Invoices | [Live Demo](https://eatzup.vercel.app/) · [Source](https://github.com/Kishore22101/Food-Delivery-App) |
| **Core Java Engineering** | Backend · OOP · Data Structures (Codec Tech) | [GitHub](https://github.com/Kishore22101) |
| **Data Science & ML Lab** | Python · Pandas · Matplotlib · Scikit-learn | [GitHub](https://github.com/Kishore22101) |
| **Web Apps & Interfaces** | HTML5 · JavaScript · React · Responsive UI | [GitHub](https://github.com/Kishore22101) |

<br/>

<img src="./.github/assets/wave-divider.svg" alt="" width="100%" />

## Design System & Tokens

All palette variables and display utilities live in `src/index.css` and `tailwind.config.js`.

| Token / Class | Value / Purpose |
|---|---|
| `--bg-void` | `#02050b` — Primary seamless dark backdrop |
| `--bg-abyss` | `#040a16` — Secondary recessed canvas tone |
| `--bg-surface` | `#071426` — Deep navy elevated surfaces & panels |
| `--accent-ice` | `#5fd1db` — Primary cyan accent & interactive highlights |
| `--accent-ice-bright` | `#98f0f6` — Specular crest highlights & shimmer peak |
| `--text-primary` | `#f1f6f9` — High-contrast primary copy |
| `--text-muted` | `#8fa5ba` — Steel gray supporting labels & metadata |
| `.masthead-letter` | Animated ice-blue gradient sheen across the hero display letters |
| `.section-display-heading` | Monumental condensed `Barlow Condensed` section headings |
| `.surface-glow-panel` | Navy gradient surface bordered with subtle cyan hairlines |
| `.hairline-top` / `.hairline-bottom` | Translucent cyan & steel structural dividers |

**Typography:** `Barlow Condensed` (Display) · `DM Sans` (Body) · `IBM Plex Mono` (Monospace labels)

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React `18.3.1`, JavaScript (ES Modules), HTML5 Canvas |
| **Motion & UI** | Framer Motion `12.23`, Tailwind CSS `3.4`, Lucide React, React Icons |
| **Contact & SEO** | FormSubmit AJAX API, OpenGraph, Twitter Cards, Schema.org JSON-LD |
| **Build & Deploy** | Create React App (`react-scripts 5.0.1`), Vercel, GitHub |

---

## Project Structure

```text
kishore-portfolio/
├── .github/
│   └── assets/
│       ├── hero-banner.svg         Animated dark-navy & cyan masthead banner
│       ├── wave-divider.svg        Animated wave pulse divider
│       └── footer-wave.svg         Animated particle horizon footer
├── public/
│   ├── assets/
│   │   ├── kishore.png             Source image for interactive particle portrait
│   │   ├── logo.png                Favicon & touch icon
│   │   ├── og-preview.jpg          Custom 1376x768 social share banner
│   │   └── Kishore_Resume.pdf      Downloadable resume PDF
│   └── index.html                  Fonts, OpenGraph, Twitter Card & JSON-LD metadata
├── src/
│   ├── assets/images/              Bundled dark-mode showcase & project visuals
│   ├── components/
│   │   ├── ParticlePortrait.jsx    Pixel-sampled interactive headshot particle canvas
│   │   ├── ParticleWave.jsx        3D perspective cyan particle wave terrain
│   │   ├── ScrollText.jsx          Bidirectional letter/word scroll choreography
│   │   ├── Navbar.jsx              3-zone top bar & mobile drawer
│   │   ├── Footer.jsx              Minimal footer with social & resume links
│   │   └── ScrollToTop.jsx         Floating back-to-top control
│   ├── data/
│   │   └── portfolioData.js        Central profile, education, projects & certs data
│   ├── pages/
│   │   ├── Home.jsx                Animated hero masthead & lead statement
│   │   ├── About.jsx               About Me, Education, Skills & Focus Areas
│   │   ├── Certificates.jsx        10 certifications with portal detail modal
│   │   ├── Internship.jsx          5 internships with parallax collage & selector
│   │   ├── Projects.jsx            Project strip & portal lightbox modal
│   │   └── Contact.jsx             Particle wave horizon, links & FormSubmit form
│   ├── App.js                      Scroll progress hairline & section orchestration
│   ├── index.css                   Design tokens, shimmer & typography utilities
│   └── index.js                    Application entry point
├── tailwind.config.js
├── package.json
└── README.md
```

<br/>

<img src="./.github/assets/wave-divider.svg" alt="" width="100%" />

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Kishore22101/kishore-portfolio.git

# Enter project directory
cd kishore-portfolio

# Install dependencies
npm install

# Run local development server
npm start
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### Production Build & Deployment

```bash
npm run build
```

Production assets are emitted to `build/`. Pushing to `main` triggers automatic deployment on **Vercel**.

---

## Connect With Me

**Kishore Kumar** — Final Year, B.Tech Artificial Intelligence & Data Science
J.N.N Institute of Engineering · Tamil Nadu, India

<p>
  <a href="https://kishorek-portfolio.vercel.app/">
    <img src="https://img.shields.io/badge/Portfolio-Live%20Site-5fd1db?style=flat-square&labelColor=071426&logo=vercel&logoColor=5fd1db" alt="Portfolio"/>
  </a>
  &nbsp;
  <a href="https://www.linkedin.com/in/kishore-kumar-0717542a1">
    <img src="https://img.shields.io/badge/LinkedIn-Kishore%20Kumar-5fd1db?style=flat-square&labelColor=071426&logo=linkedin&logoColor=5fd1db" alt="LinkedIn"/>
  </a>
  &nbsp;
  <a href="https://github.com/Kishore22101">
    <img src="https://img.shields.io/badge/GitHub-Kishore22101-98f0f6?style=flat-square&labelColor=071426&logo=github&logoColor=98f0f6" alt="GitHub"/>
  </a>
  &nbsp;
  <a href="https://www.instagram.com/itz.kizzzy?jplx=emZxdXZ1aXFqeXBk&utm_source=qr">
    <img src="https://img.shields.io/badge/Instagram-@itz.kizzzy-5fd1db?style=flat-square&labelColor=071426&logo=instagram&logoColor=5fd1db" alt="Instagram Personal"/>
  </a>
  &nbsp;
  <a href="https://www.instagram.com/kizzislost?dmpr=MTh4OGpuN3hvZm5pag==">
    <img src="https://img.shields.io/badge/Drawings-@kizzislost-98f0f6?style=flat-square&labelColor=071426&logo=instagram&logoColor=98f0f6" alt="Instagram Drawings"/>
  </a>
  &nbsp;
  <a href="mailto:kishore22oct@gmail.com">
    <img src="https://img.shields.io/badge/Email-kishore22oct@gmail.com-8fa5ba?style=flat-square&labelColor=071426&logo=gmail&logoColor=5fd1db" alt="Email"/>
  </a>
</p>

---

## License

Licensed under the **MIT License**. Feel free to explore or adapt the architecture for your own work.

<br/>

<div align="center">
  <img src="./.github/assets/footer-wave.svg" alt="Animated particle wave footer" width="100%" />
</div>
