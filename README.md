# Joseph Deysolong — Portfolio

Personal portfolio website built with React 19, TypeScript, and Tailwind CSS v4.

## Architecture

```text
website-portfolio/
├── public/
│   └── logos/
└── src/
    ├── components/
    │   ├── hero/
    │   └── ui/
    ├── content/
    ├── hooks/
    ├── utils/
    └── types.ts
```

- `public/` — Static assets including project screenshots, portrait cutout, background texture, and resume PDF.
- `public/logos/` — Local SVG technology and social icons served directly from the site.
- `src/types.ts` — Pure TypeScript domain contracts (`Project`, `SiteConfig`, `Credential`, `SkillItem`, `SectionInfo`, `ImageRef`) with zero outward dependencies.
- `src/content/` — Typed portfolio content (`site`, `projects`, `skills`, `profile`, `sections`) ordered `About -> Projects -> Resume`.
- `src/utils/` — Asset resolution (`asset`, `imageRef`) and native scroll/focus helpers (`scrollToSection`, `setScrollLocked`).
- `src/hooks/` — Browser adapters (`useActiveSection`, `useMotionEffects`) built on `IntersectionObserver` and `requestAnimationFrame` with zero animation library dependencies.
- `src/components/` — Full-width editorial bands (`TopNav`, `Hero`, `ProjectsSection`, `AboutSection`, `ResumeSection`, `Footer`, `BackgroundTexture`), hero subcomponents (`hero/`), and UI primitives (`ui/`).

### Dependency Boundaries

Dependencies point strictly inward (`components` → `hooks` / `content` → `utils` → `types.ts`), enforced via `no-restricted-imports` in `eslint.config.js`.
