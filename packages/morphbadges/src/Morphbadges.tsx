import { forwardRef, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DEFAULT_VARIANT, VARIANT_ACCENTS, type MorphVariant } from "./variants";

export type MorphSize = "sm" | "md" | "lg";

/** One named state the badge can morph into. */
export interface MorphState {
  /** Text shown in the pill. Swaps in place when the badge morphs. */
  label: string;
  /** Built-in semantic color. Ignored if `color` is set. */
  variant?: MorphVariant;
  /** Custom accent color (any CSS color). Overrides `variant`. */
  color?: string;
  /** Optional leading icon. Cross-fades when the state changes. */
  icon?: ReactNode;
  /** Show the leading status dot (default: true when there is no icon). */
  dot?: boolean;
  /** Pulse the status dot — handy for "live"/in-progress states. */
  pulse?: boolean;
  /** Fill the pill with the accent instead of a soft tint. */
  solid?: boolean;
}

export interface MorphbadgesProps {
  /** Map of state-key → state descriptor. Provide this to enable morphing. */
  states?: Record<string, MorphState>;
  /** The currently active key into `states`. Change it to morph. */
  state?: string;

  /** Static label (used when `states` is not provided). */
  children?: ReactNode;
  variant?: MorphVariant;
  color?: string;
  icon?: ReactNode;
  dot?: boolean;
  pulse?: boolean;
  solid?: boolean;

  size?: MorphSize;
  /** Total morph duration in ms (shape + color). Default 440. */
  duration?: number;

  className?: string;
  style?: CSSProperties;
}

interface Frame {
  key: string;
  label: string;
  accent: string;
  icon: ReactNode;
  dot: boolean;
  pulse: boolean;
  solid: boolean;
}

const EASE = [0.65, 0, 0.35, 1] as const;

function accentOf(o: { color?: string; variant?: MorphVariant }): string {
  if (o.color) return o.color;
  return VARIANT_ACCENTS[o.variant ?? DEFAULT_VARIANT];
}

export const Morphbadges = forwardRef<HTMLSpanElement, MorphbadgesProps>(
  function Morphbadges(props, ref) {
    const {
      states,
      state,
      children,
      variant,
      color,
      icon,
      dot,
      pulse,
      solid,
      size = "md",
      duration = 440,
      className,
      style,
    } = props;

    const reduce = useReducedMotion();

    const frame: Frame = (() => {
      if (states && state != null && states[state]) {
        const s = states[state];
        return {
          key: state,
          label: s.label,
          accent: accentOf(s),
          icon: s.icon ?? null,
          dot: s.dot ?? s.icon == null,
          pulse: s.pulse ?? false,
          solid: s.solid ?? false,
        };
      }
      const label = typeof children === "string" ? children : "";
      return {
        key: `${label}|${color ?? variant ?? ""}`,
        label,
        accent: accentOf({ color, variant }),
        icon: icon ?? null,
        dot: dot ?? icon == null,
        pulse: pulse ?? false,
        solid: solid ?? false,
      };
    })();

    // Motion timing (seconds). Label swaps a touch faster than the shape morph.
    const shape = reduce ? 0 : duration / 1000;
    const swap = reduce ? 0 : Math.min(0.26, (duration / 1000) * 0.62);
    const blur = 2;
    const y = 8;

    const staticChild =
      frame.label === "" && children != null ? children : null;

    return (
      <motion.span
        ref={ref}
        layout
        className={["mb", `mb--${size}`, frame.solid ? "mb--solid" : "", className]
          .filter(Boolean)
          .join(" ")}
        style={{ borderRadius: 999, ...style }}
        initial={{ ["--mb-accent" as string]: frame.accent } as never}
        animate={{ ["--mb-accent" as string]: frame.accent } as never}
        transition={{
          layout: { duration: shape, ease: EASE },
          default: { duration: shape, ease: EASE },
        }}
        role="status"
        aria-live="polite"
      >
        {frame.dot && (
          <motion.span
            layout="position"
            className={["mb-dot", frame.pulse ? "mb-dot--pulse" : ""]
              .filter(Boolean)
              .join(" ")}
            aria-hidden="true"
          />
        )}

        {frame.icon != null && (
          <span className="mb-icon" aria-hidden="true">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={frame.key}
                layout="position"
                className="mb-icon-layer"
                initial={{ opacity: 0, scale: 0.25, filter: `blur(${blur}px)` }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.25, filter: `blur(${blur}px)` }}
                transition={{ duration: swap, ease: "easeInOut" }}
              >
                {frame.icon}
              </motion.span>
            </AnimatePresence>
          </span>
        )}

        <span className="mb-label">
          {staticChild ?? (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={frame.label}
                layout="position"
                className="mb-label__t"
                initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -y, filter: `blur(${blur}px)` }}
                transition={{ duration: swap, ease: "easeOut" }}
              >
                {frame.label}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      </motion.span>
    );
  }
);
