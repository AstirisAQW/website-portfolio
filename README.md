# Joseph Deysolong — Portfolio

Personal portfolio website built with React 19, TypeScript, and Tailwind CSS v4.

## Commands

```bash
npm install
npm run dev
npm test
npm run build
```

## Architecture

```text
website-portfolio/
├── public/
│   ├── fonts/
│   └── logos/
└── src/
    ├── components/
    │   ├── about/
    │   ├── footer/
    │   ├── hero/
    │   ├── projects/
    │   ├── resume/
    │   └── ui/
    ├── content/
    ├── hooks/
    ├── styles/
    ├── utils/
    └── types.ts
```

- `public/` — Static assets including project screenshots, portrait cutout, background texture, and resume PDF.
- `public/visitor-map.html` — Third-party visitor map, loaded in a sandboxed frame so its script cannot reach the site.
- `public/fonts/` — Geist font file and its license.
- `public/logos/` — Local SVG technology and social icons served directly from the site.
- `src/types.ts` — Pure TypeScript domain contracts (`Project`, `SiteConfig`, `Credential`, `SkillGroup`, `SectionInfo`, `ImageRef`) with zero outward dependencies.
- `src/content/` — Typed portfolio content (`site`, `projects`, `skills`, `profile`, `sections`) ordered `About -> Projects -> Resume`.
- `src/utils/` — Asset resolution (`asset`, `imageRef`), scrolling (`scrollToSection`), media queries (`runWhileMatches`), and scroll and resize tracking (`trackViewport`).
- `src/hooks/` — One React hook per file, connecting components to browser features with no animation library.
- `src/styles/` — Font loading (`fonts.css`), design tokens (`theme.css`), element defaults (`base.css`), and animations (`motion.css`).
- `src/components/` — One folder per page section, shared pieces in `ui/`, and page-wide parts (`TopNav`, `BackgroundTexture`) at the top level.

### Dependency Boundaries

Dependencies point strictly inward (`components` → `hooks` / `content` → `utils` → `types.ts`), enforced via `no-restricted-imports` in `eslint.config.js`.
