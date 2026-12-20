# rohit-khanna.github.io

My personal site: a static page built with [Astro](https://astro.build) and TypeScript.

## Edit the content

All the text is in `src/data/`:

| File | What it holds |
|---|---|
| `profile.ts` | Headline, intro, skills and contact links |
| `caseStudies.ts` | Case studies |
| `career.ts` | Employers, roles and education |
| `learning.ts` | Learning projects |

Colors, fonts and spacing are in `src/styles/global.css`.

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs the packages (Node 22.23.4 or later, even-numbered versions only) |
| `npm run dev` | Starts the site at http://localhost:4321 |
| `npm run build` | Checks the types and builds to `dist/` |
| `npm test` | Runs the Playwright tests on the last build. The first time, run `npx playwright install chromium`. |

Each push to `master` builds the site, then deploys it to GitHub Pages.

## Also here

[JS Design Patterns](JS%20Design%20Patterns/README.md): notes and code samples.
