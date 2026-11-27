/**
 * Single source of truth for the site's two orthogonal appearance axes:
 *
 *   theme-palette -> which color scheme  (data-theme on <html>)
 *   ui-mode       -> which look          (data-ui on <html>)
 *
 * The two looks are "default" (the editorial layout) and "tui", which is the
 * value behind the look the site calls "minimal" in its UI.
 *
 * Both are persisted in localStorage and applied by the inline pre-paint
 * script in BaseLayout so there is no flash of the wrong look.
 */

export const STORAGE_PALETTE = "theme-palette";
export const STORAGE_UI = "ui-mode";

export const THEMES = [
  { id: "original", label: "Original", color: "#a41c1a", description: "Warm earth tones" },
  { id: "tokyo-midnight", label: "Tokyo Midnight", color: "#7aa2f7", description: "Neon blue nightscape" },
  { id: "dracula", label: "Dracula", color: "#bd93f9", description: "Purple twilight haze" },
  { id: "blood-moon", label: "Blood Moon", color: "#dc143c", description: "Black void & crimson" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const THEME_IDS: ThemeId[] = THEMES.map((t) => t.id);

/** Looks. "default" is the editorial layout, "tui" is the terminal. */
export const UI_MODES = ["default", "tui"] as const;
export type UiMode = (typeof UI_MODES)[number];

export const isUiMode = (value: unknown): value is UiMode =>
  typeof value === "string" && (UI_MODES as readonly string[]).includes(value);

export const isThemeId = (value: unknown): value is ThemeId =>
  typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
