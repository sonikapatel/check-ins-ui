# @check-ins/ui

React component library for **Check-Ins**, generated from the Figma file *Check-Ins New* (page *Check-Ins Design System*).
Figma is the source of truth. Agents: read [CLAUDE.md](CLAUDE.md) first; history and decisions are in [PLAN.md](PLAN.md).

## Requirements

Node 22.12 or newer (Storybook needs it) and pnpm 10.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Storybook catalog at http://localhost:6006 |
| `pnpm build` | Builds the library into `dist/` |
| `pnpm typecheck` / `pnpm lint` / `pnpm test` | Checks |
| `pnpm sync-tokens` | Regenerates `src/styles/tokens.css` from `tokens/tokens.json` |

## Use

```tsx
import "@check-ins/ui/styles.css";
import { ThemeProvider, Icon } from "@check-ins/ui";

<ThemeProvider defaultTheme="system">
  <Icon name="circle-check" />
</ThemeProvider>
```
