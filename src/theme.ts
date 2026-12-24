export type ActiveTheme = "neomorphism" | "bw" | "dark" | "light";

export const THEME_STORAGE_KEY = "lighthouse-theme";

export interface ThemeOption {
  id: ActiveTheme;
  label: string;
  description: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: "neomorphism",
    label: "Neomorphism",
    description: "Soft extruded surfaces",
  },
  {
    id: "bw",
    label: "Black & White",
    description: "High-contrast monochrome",
  },
  {
    id: "dark",
    label: "Dark",
    description: "Low-light slate palette",
  },
  {
    id: "light",
    label: "Light",
    description: "Crisp flat daylight",
  },
];

export function isActiveTheme(val: unknown): val is ActiveTheme {
  return (
    val === "neomorphism" ||
    val === "bw" ||
    val === "dark" ||
    val === "light"
  );
}

export function resolveInitialTheme(fallback?: unknown): ActiveTheme {
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isActiveTheme(saved)) return saved;
    } catch {
      // Ignore storage access errors in sandboxed iframes
    }
  }
  if (isActiveTheme(fallback)) return fallback;
  return "neomorphism";
}

export function persistTheme(nextTheme: ActiveTheme): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
    // Ignore storage write restrictions
  }
}
