# Prajwal M — portfolio

Two versions of my developer portfolio. Each one is a standalone Vite + React + TypeScript app.

| Folder | What it is | Stack |
| --- | --- | --- |
| [`3d-portfolio/`](3d-portfolio) | Bold dark landing page with my photo, project screens and stacking project cards | React 18, Tailwind CSS 3, Framer Motion |
| [`classic-portfolio/`](classic-portfolio) | Editorial one-pager with an interactive coding question, project demos and a printable résumé | React 19, Tailwind CSS 4, GSAP, Lenis |

## Run locally

```bash
cd 3d-portfolio        # or classic-portfolio
npm install
npm run dev
```

## Deploy on Vercel

Import this repository and set **Root Directory** to `3d-portfolio` or `classic-portfolio`. Use Framework preset Vite, build command `npm run build` and output directory `dist`.
