# morphbadges

A dynamic, **state-based badge** that smoothly morphs between states in real time. One element — its **label**, **color**, **width** and **icon** all tween as your data changes: `free → paid`, `member → admin`, `pending → done`.

The transition _is_ the component. Built on the tuned CSS transitions from [transitions.dev](https://transitions.dev) — text states swap, card resize and icon swap — plus an animated accent color.

## Repo layout

```
morphbadges/
├─ packages/morphbadges/   # the npm package (React + TypeScript, built with tsup)
└─ apps/landing/           # the landing page (Vite + React) that demos it
```

It's a [Bun](https://bun.sh) workspace.

## Develop

```bash
bun install        # install everything (run once)
bun run dev        # start the landing page at http://localhost:5173
```

The landing imports the package as `morphbadges` and Vite aliases it to the
package **source**, so edits to the component are hot-reloaded with no build step.

## Build

```bash
bun run build:lib       # build the publishable package -> packages/morphbadges/dist
bun run build:landing   # build the landing page       -> apps/landing/dist
bun run build           # both
```

## The package

See [packages/morphbadges/README.md](packages/morphbadges/README.md) for the full
API. The short version:

```tsx
import { Morphbadges } from "morphbadges";
import "morphbadges/styles.css";

<Morphbadges
  state={tier}
  states={{
    free: { label: "Free", variant: "neutral" },
    pro: { label: "Pro", variant: "info" },
    enterprise: { label: "Enterprise", variant: "premium" },
  }}
/>;
```

Change `state` → the badge morphs.

## License

MIT
