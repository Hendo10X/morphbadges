import { useEffect, useState } from "react";
import { Morphbadges, type MorphState } from "morphbadges";

/* ------------------------------------------------------------------ data --- */

interface Demo {
  order: string[];
  states: Record<string, MorphState>;
}

const DEMOS: Demo[] = [
  {
    order: ["free", "pro", "enterprise"],
    states: {
      free: { label: "Free", variant: "neutral", dot: false },
      pro: { label: "Pro", variant: "info", dot: false },
      enterprise: { label: "Enterprise", variant: "premium", dot: false },
    },
  },
  {
    order: ["member", "admin", "owner"],
    states: {
      member: { label: "Member", variant: "neutral", dot: false },
      admin: { label: "Admin", variant: "purple", dot: false },
      owner: { label: "Owner", variant: "success", dot: false },
    },
  },
  {
    order: ["pending", "processing", "paid"],
    states: {
      pending: { label: "Pending", variant: "warning", dot: false },
      processing: { label: "Processing", variant: "info", dot: false },
      paid: { label: "Paid", variant: "success", dot: false },
    },
  },
  {
    order: ["queued", "running", "passed"],
    states: {
      queued: { label: "Queued", variant: "neutral", dot: false },
      running: { label: "Running", variant: "info", dot: false },
      passed: { label: "Passed", variant: "success", dot: false },
    },
  },
  {
    order: ["placed", "shipped", "delivered"],
    states: {
      placed: { label: "Placed", variant: "info", dot: false },
      shipped: { label: "Shipped", variant: "purple", dot: false },
      delivered: { label: "Delivered", variant: "success", dot: false },
    },
  },
];

const REPO = "Hendo10X/morphbadges";

const MANAGERS = {
  npm: "npm install morphbadges",
  yarn: "yarn add morphbadges",
  pnpm: "pnpm add morphbadges",
  bun: "bun add morphbadges",
} as const;
type Manager = keyof typeof MANAGERS;

const USAGE = `import {Morphbadges} from "morphbadges";
import "morphbadges/styles.css";

<Morphbadges state={tier} states={{
  free: {label: "Free", variant: "neutral"},
  pro: {label: "Pro", variant: "info"},
}} />`;

/* ----------------------------------------------------------------- hooks --- */

function useTick(
  length: number,
  ms: number,
  playing: boolean,
  speed: number,
  seed = 0
) {
  const [i, setI] = useState(seed % length);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((x) => (x + 1) % length), ms / speed);
    return () => clearInterval(id);
  }, [length, ms, playing, speed]);
  return i;
}

function formatStars(n: number): string {
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k";
  return String(n);
}

/* ------------------------------------------------------------ components --- */

function GitHubStars() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`https://api.github.com/repos/${REPO}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (alive && typeof data?.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  return (
    <a
      className="ghstars"
      href={`https://github.com/${REPO}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Star morphbadges on GitHub"
    >
      <svg className="ghstars__logo" viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"
        />
      </svg>
      <span>Star on GitHub</span>
      <span className="ghstars__count">
        <svg className="ghstars__star" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="m12 2 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.8 6.1 20.8l1.2-6.6L2.5 9l6.6-.9L12 2Z"
          />
        </svg>
        {stars == null ? "—" : formatStars(stars)}
      </span>
    </a>
  );
}

function DemoBadge({
  demo,
  seed,
  playing,
  speed,
}: {
  demo: Demo;
  seed: number;
  playing: boolean;
  speed: number;
}) {
  const i = useTick(demo.order.length, 2600, playing, speed, seed);
  return (
    <Morphbadges
      size="md"
      state={demo.order[i]}
      states={demo.states}
      duration={Math.round(520 / speed)}
    />
  );
}

function Install() {
  const [mgr, setMgr] = useState<Manager>("npm");
  const [copied, setCopied] = useState(false);
  const cmd = MANAGERS[mgr];

  return (
    <div className="install">
      <div className="install__tabs">
        {(Object.keys(MANAGERS) as Manager[]).map((m) => (
          <button
            key={m}
            type="button"
            className={"tab" + (m === mgr ? " tab--on" : "")}
            onClick={() => setMgr(m)}
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          className="install__copy"
          onClick={() => {
            navigator.clipboard?.writeText(cmd).then(
              () => {
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              },
              () => {}
            );
          }}
        >
          {copied ? "copied" : "copy"}
        </button>
      </div>
      <code className="install__cmd">
        <span className="install__prompt">$</span> {cmd}
      </code>
    </div>
  );
}

/* ------------------------------------------------------------------- app --- */

const SPEEDS = [1, 1.5, 2] as const;

export function App() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);

  return (
    <main className="wrap">
      <div className="intro">
        <div className="intro__top">
          <h1 className="title">morphbadges</h1>
          <span className="version">v.1.0</span>
        </div>
        <p className="desc">
          Morphbadges is a dynamic state-based UI component system where a single
          badge smoothly transforms into different states.
        </p>
        <Install />
      </div>

      <div className="demo">
        {DEMOS.map((d, idx) => (
          <DemoBadge key={idx} demo={d} seed={idx} playing={playing} speed={speed} />
        ))}
      </div>

      <div className="controls">
        <button
          type="button"
          className="ctrl"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? "❚❚ pause" : "▶ play"}
        </button>
        <div className="speeds">
          {SPEEDS.map((s) => (
            <button
              key={s}
              type="button"
              className={"speed" + (s === speed ? " speed--on" : "")}
              onClick={() => setSpeed(s)}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>

      <section className="usage">
        <h2>Usage</h2>
        <pre className="code">
          <code>{USAGE}</code>
        </pre>
      </section>

      <footer className="foot">
        <GitHubStars />
      </footer>
    </main>
  );
}
