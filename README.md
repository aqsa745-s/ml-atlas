# ML Atlas — Interactive Machine Learning Learning Platform

**Understand the mathematics. Explore the intelligence. Build practical intuition.**

ML Atlas is an independent learning environment that connects machine-learning concepts with mathematical reasoning, interactive visualizations, simulations, Python examples, datasets, evaluation and real-world problem solving.

## Learning experience

- **19 topic workspaces** organized into foundations, supervised learning, unsupervised learning and integrated topics.
- **15 connected learning sections** in each topic workspace, from concept explanation and mathematical formulation to implementation, evaluation and applications.
- **2D and 3D visual exploration**, interactive concept explorers, simulations and what-if controls.
- **Python and scikit-learn examples**, model comparisons, dataset resources and knowledge checks.
- **Digital artifact workspaces** linked to individual algorithms and their use cases.

## Technology

- Next.js 14 App Router and React 18
- TypeScript and Tailwind CSS
- Three.js / React Three Fiber for 3D scenes
- KaTeX for mathematical notation
- Zustand for lightweight UI state
- Framer Motion and Lucide icons

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm run start
```

## Project structure

- `app/` — routes, page layouts and global styling
- `components/home/` — landing experience and interactive hero scene
- `components/layout/` — navigation, theme, command palette and footer
- `components/shared/` — topic visualizations, labs, code and assessment components
- `lib/topics.ts` — topic library and group metadata
- `lib/deep-dive.ts` — detailed topic content and artifact definitions
- `lib/sections.ts` — platform workspaces and navigation destinations

## Important implementation notes

The platform is designed to be transparent about what runs in the browser and what is presented as a code example or guided workflow. In particular, Python code examples are not represented as an in-browser Python runtime. Feature counts and implementation status should be read from the platform status page rather than inferred from the number of cards shown.
