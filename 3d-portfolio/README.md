# Prajwal M — portfolio (3D template edition)

React 18, TypeScript, Vite, Tailwind CSS 3, Framer Motion and lucide-react.

```bash
npm install
npm run dev      # local preview
npm run build    # typecheck + production build into dist/
```

## Editing content

Everything is in `src/data/content.ts`: profile, freelance figures, about text, services, projects (each card has three panels: a screenshot, a feature list, a stack list, a result or a code sample), experience, education, skills and the marquee tiles.

Images live in `public/work/`. To use a sharper portrait, put a higher-resolution photo there and update `profile.photo`.

## Deploying (Vercel)

Framework preset: Vite · Build command `npm run build` · Output directory `dist`.
