# ML Atlas — Interactive Learning Workspace Update

This update builds on the supplied ML Atlas Next.js template and preserves its 19-topic navigation and course structure while replacing the previous topic-page layout with the requested 15-section learning workspace.

## Updated
- `app/topics/[slug]/page.tsx`: all 19 topics now render the same 14 requested sections in the user's exact order.
- `lib/deep-dive.ts`: topic-specific mathematical detail, assumptions, concept parameters, what-if scenarios, evaluation protocols, execution sequences, applied case studies and five digital artifacts for each topic.
- `components/shared/ConceptExplorer.tsx`: independent concept parameter explorer.
- `components/shared/Algorithm2D.tsx`: responsive 2D canvas plots with topic-specific geometry and a control.
- `components/shared/Algorithm3D.tsx`: rotatable 3D point-cloud / decision-surface concept scenes with a spread control.
- `components/shared/LiveCalculationLab.tsx`: separate numeric calculation controls and calculation traces.
- `components/shared/WhatIfLab.tsx`: independent baseline-versus-changed scenario interpretation.
- `components/shared/ArtifactGallery.tsx`: five task-oriented tool entries per topic; browser-side CSV inspection/cleaning, numeric estimation, text classification, clustering, evaluation, PCA projection, threshold exploration, nearest-neighbour voting, forest vote aggregation, regression error metrics (MAE/RMSE/R²), toy decision-tree paths and IoU calculation.
- `components/shared/ExecutionSteps.tsx`: topic-specific end-to-end algorithm execution sequence.
- `app/[section]/page.tsx`: global 95-entry Digital Artifact Gallery directory and revised coverage page.
- `app/page.tsx`, `components/home/Hero.tsx`, `app/globals.css`: custom editorial scientific-observatory visual identity instead of a standard admin-dashboard template.
- `lib/registry.ts`, `README.md`: implementation counters and honest scope notes.

## Important scope notes
- Each topic has five separate artifact entries, but the entries reuse a smaller set of browser-side tool engines. Some are transparent educational calculations, not trained production models.
- 2D and 3D scenes use generated explanatory data; they are not claims of measured results from a company dataset.
- The real-world cases are proposed industry problem-solving designs. They do not claim that a named organization provided private records.
- The live calculation and what-if sections explain selected algorithmic quantities and directional effects; full model training for every topic is not implemented.
- Dedicated reversible animations, Pyodide execution and a full image-based face detector are not included in this build.

## Validation
- ZIP source archives were checked before editing.
- TypeScript/TSX syntax transpilation check: 54 source files, zero syntax diagnostics.
- Topic data type-check: passed for `deep-dive.ts`, `topics.ts` and `topic-content.ts`.
- Python snippets: 18 of 19 examples executed successfully; face detection was not executed because it requires a local authorized `image.jpg`.
- Full Next.js production build could not be verified because `npm ci` timed out while retrieving dependencies in this environment. Run `npm install` and `npm run build` locally before GitHub/Vercel deployment.
