# Prajwal M — portfolio

Single-page developer portfolio built with React, strict TypeScript, Vite, Tailwind CSS v4, GSAP (ScrollTrigger + `@gsap/react`), Lenis, lucide-react and the React Bits **Split Text** component.

## Local commands

```bash
npm install        # install dependencies
npm run dev        # local preview at http://localhost:5173
npm run typecheck  # TypeScript (strict) project check
npm run lint       # oxlint
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build locally
```

## Editing content

All copy and facts live in **`src/data/portfolio.ts`**:

- `profile`: name, role, location, intro, email and profile links.
- `freelance`: the single freelance record (start date, `clients`, `completedProjects`, `ongoingProjects`). The hero figures, the experience entry and the printable résumé all read from it. Change a number once and it updates everywhere.
- `experience`: roles, newest first. `highlights` show immediately. `details` sit behind "More details" on the site, and the résumé prints all of them.
- `projects`, `skills`, `education`, and `sampleQuestion` (the coding question used in the hero and the organiser demo).

The résumé view is at `/#resume`. "Print / Save PDF" uses the browser print dialog. Printing from any page produces the same A4 résumé, without navigation, animations or demos.

## Project structure

```
src/
  data/portfolio.ts            typed, editable content
  lib/motion.ts                GSAP registration + media-query hook
  components/
    SmoothScroll.tsx           single Lenis instance driven by the GSAP ticker (desktop only)
    Header.tsx, Hero.tsx, FreelanceStats.tsx, AssessmentQuestion.tsx
    Work.tsx, ProjectStory.tsx, demos/   interactive "Illustrative demo" previews
    Experience.tsx, Skills.tsx, Contact.tsx, Footer.tsx
    Resume.tsx, ResumeView.tsx printable résumé
    reactbits/SplitText.tsx    React Bits Split Text (TS + Tailwind), from reactbits.dev/r/SplitText-TS-TW
```

## Deploying to Vercel

Import the repository in Vercel and use these settings:

| Setting          | Value           |
| ---------------- | --------------- |
| Framework preset | Vite            |
| Build command    | `npm run build` |
| Output directory | `dist`          |
| Install command  | `npm install`   |

No environment variables, backend or API keys are needed. Once you have a domain, you can add `og:url` and an `og:image` to `index.html`.

## Private material

Keep résumé PDFs, briefs and notes outside `public/` and `src/`. `.gitignore` excludes `private/`, `*.pdf` and the original brief file.
