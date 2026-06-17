/**
 * Built-in semantic variants. Each maps to a single accent color; the badge
 * derives its background, text and ring from that accent via color-mix, so the
 * whole pill recolors in one animated motion when the accent changes.
 */
export type MorphVariant =
  | "neutral"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "purple"
  | "premium";

export const VARIANT_ACCENTS: Record<MorphVariant, string> = {
  neutral: "#8b8b86",
  success: "#16a34a",
  info: "#2563eb",
  warning: "#e08a00",
  danger: "#e0382a",
  purple: "#7c3aed",
  premium: "#c08a1e",
};

export const DEFAULT_VARIANT: MorphVariant = "neutral";
