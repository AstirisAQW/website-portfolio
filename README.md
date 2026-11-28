# Joseph Deysolong — Portfolio

Personal portfolio website built with React 19, TypeScript, Tailwind CSS v4, GSAP, and Lenis.

## Architecture

```text
website-portfolio/
├── public/
│   └── logos/
├── scripts/
└── src/
    ├── components/
    │   ├── hero/
    │   └── ui/
    ├── content/
    ├── hooks/
    ├── motion/
    ├── types/
    └── utils/
```

- `public/` — Static assets including project screenshots, portraits, background textures, and the resume PDF.
- `public/logos/` — Local SVG technology and social icons served directly from the site.
- `scripts/` — Build-time utilities such as PNG dimension extraction (`image-sizes.mjs`).
- `src/types/` — **Domain Contracts (Entities Layer)**: Pure TypeScript interfaces (`Project`, `SiteConfig`, `Education`, `Certification`, `SkillItem`, `SectionInfo`, `ImageRef`) with zero outward dependencies.
- `src/content/` — **Application Data Layer**: Typed portfolio content (`site`, `projects`, `skills`, `profile`, `sections`) and generated image dimensions.
- `src/utils/` — **Asset Adapters**: Vite base-path and generated image-dimension resolution (`asset`, `imageRef`).
- `src/hooks/` — **Browser Adapters**: Viewport intersection observer hook and pure page-end section resolution (`useActiveSection`).
- `src/motion/` — **Motion Drivers (Frameworks & Drivers Layer)**: Centralized GSAP plugin registration, Lenis smooth scroll, and declarative motion hooks (`useHeroIntro`, `usePointerDrift`, `useSectionMotion`).
- `src/components/` — **Humble Views (UI Layer)**: Top-level page sections (`Hero`, `Sidebar`, `AboutSection`, `ProjectsSection`, `ResumeSection`, `Footer`) that render view data and delegate motion to `src/motion/` hooks.
- `src/components/hero/` — Modular hero view subcomponents (`StatusStrip`, `PortraitFrame`, `HeroActions`).
- `src/components/ui/` — Reusable presentation primitives (`Card`, `LinkButton`, `Icons`).

### The Dependency Rule

Dependencies point strictly inward (`components` → `motion` / `hooks` / `content` → `utils` → `types`), enforced via `no-restricted-imports` in `eslint.config.js`.
