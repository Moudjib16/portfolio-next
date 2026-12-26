export const OMARCHY_THEMES = [
  {
    id: "tokyo-night",
    label: "tokyo",
    name: "Tokyo Night",
    subtitle: "Default desktop palette",
    wallpaper: "/wallpapers/winding-road.webp",
    swatchBg: "#1a1b26",
    swatchAccent: "#7aa2f7",
    swatchSecondary: "#bb9af7",
  },
  {
    id: "matte-black",
    label: "dark",
    name: "Matte Black",
    subtitle: "Dark obsidian & amber",
    wallpaper: "/wallpapers/dark-waters.webp",
    swatchBg: "#121212",
    swatchAccent: "#e68e0d",
    swatchSecondary: "#d35f5f",
  },
  {
    id: "vantablack",
    label: "black",
    name: "Vantablack",
    subtitle: "Pure OLED monochrome",
    wallpaper: "/wallpapers/dot-hands.webp",
    swatchBg: "#000000",
    swatchAccent: "#e5e5e5",
    swatchSecondary: "#8d8d8d",
  },
  {
    id: "everforest",
    label: "forest",
    name: "Everforest",
    subtitle: "Dark pine green",
    wallpaper: "/wallpapers/tree-tops.webp",
    swatchBg: "#21272c",
    swatchAccent: "#a7c080",
    swatchSecondary: "#7fbbb3",
  },
] as const;

export type ThemeId = (typeof OMARCHY_THEMES)[number]["id"];

export const DEFAULT_THEME: ThemeId = "tokyo-night";

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return OMARCHY_THEMES.some((theme) => theme.id === value);
}

export function getThemeMeta(id: ThemeId) {
  return OMARCHY_THEMES.find((theme) => theme.id === id) ?? OMARCHY_THEMES[0];
}

export function readDomTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const current = document.documentElement.dataset.theme;
  return isThemeId(current) ? current : DEFAULT_THEME;
}

/**
 * Request an Omarchy theme switch. HyprlandWallpaper intercepts this event,
 * decodes the target wallpaper, runs the slanted diagonal center-out reveal,
 * and applies the theme dataset & localStorage in sync with the reveal.
 */
export function requestOmarchyTheme(theme: ThemeId) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("portfolio:request-theme", {
      detail: { theme },
    }),
  );
}
