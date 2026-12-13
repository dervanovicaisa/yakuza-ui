export type Theme = "light" | "dark";

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("yk-theme", theme);
}

export function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getStoredTheme(): Theme {
  const stored = localStorage.getItem("yk-theme");
  return stored === "light" || stored === "dark" ? stored : getSystemTheme();
}

export function initTheme(theme?: Theme) {
  setTheme(theme ?? getStoredTheme());
}
