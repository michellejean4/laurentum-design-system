# Laurentum — Design System

A React + TypeScript component library, built from the **Laurentum — DS**
design tokens in Figma and documented in Storybook.

🔗 **Live Storybook:** _published automatically to GitHub Pages on every push to `main`._

## What's inside

- **Foundations** — colour, typography, spacing, radius, and elevation tokens,
  visualized. Source of truth: [`src/tokens/tokens.css`](src/tokens/tokens.css).
- **Components** — Button and Text Field, each specified to match the Figma
  component exactly (anatomy, variants, sizes, states, and a full props API).

## Run it locally

```bash
npm install
npm run storybook      # opens the component workshop at http://localhost:6006
```

## Other commands

```bash
npm run build-storybook   # build the static Storybook site (what gets published)
npm run build             # build the demo app (Vite)
```

## Using a component

```tsx
import { Button, TextField } from './src/components';

<TextField label="Work email" placeholder="you@company.com" required />
<Button>Get started</Button>
```

All styling comes from CSS variables in `src/tokens/tokens.css`. Change a token
there and every component updates at once.

---

Generated with Storybook 10 · Vite · React 19.
