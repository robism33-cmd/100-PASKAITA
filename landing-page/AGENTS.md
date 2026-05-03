# AGENTS.md — AI Agent Instructions

Purpose: provide concise, actionable guidance for AI coding agents working on this repo, with a focus on enabling a "live preview" workflow (`livePrew`).

- **Project root**: this repo's app lives in the `landing-page` folder; see [landing-page/README.md](landing-page/README.md) for general info.
- **Dev (live preview)**: use `npm install` then `npm run dev` to start Vite with HMR and open the browser. The `preview` script (`npm run preview`) runs the built site for manual verification.
- **Build**: `npm run build` produces the production assets using Vite.
- **Key entry files**:
  - `index.html` (project root)
  - `src/main.jsx` (app bootstrap)
  - `src/App.jsx` (top-level component)
- **Styling**: SCSS is used in component folders (see `src/pages/navigation/Navigation.scss`). `sass` dependency is present.
- **Conventions**:
  - Components live under `src/components` and `src/pages`.
  - Static assets under `public/` and `src/assets/`.
  - Keep changes small and run `npm run lint` when editing JS/JSX.
- **Troubleshooting live preview (quick checks)**:
  1. If dev server doesn't open, run `npx vite --open` to see errors.
  2. If HMR doesn't pick changes, ensure `src` files are edited (not `public`) and check console for CORS or port conflicts.
  3. If build fails, run `npm run build` and inspect Vite error output.

Notes for agents:
- Prefer linking to repository docs rather than copying them.
- When making changes, run `npm run dev` locally and verify HMR updates the browser.
- If asked to automate preview tasks, create scripts or GitHub Actions that call `npm run build` and `npm run preview`.

If you want, I can also:
- add a `.github/copilot-instructions.md` that references these rules, or
- create an agent `skill` that runs `npm install` and `npm run dev` and reports status.
