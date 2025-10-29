// src/lib/theme.js
export function getStoredTheme() {
  return localStorage.getItem("theme"); // 'light' | 'dark' | 'system' | null
}

export function resolveTheme(value) {
  if (value === "light" || value === "dark") return value;
  // 'system' or null => use media query
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function applyTheme(mode) {
  const theme = resolveTheme(mode);
  const root = document.documentElement;
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  localStorage.setItem("theme", mode); // store the *selection* (light|dark|system)
}

export function onSystemThemeChange(cb) {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => cb(mq.matches ? "dark" : "light");
  mq.addEventListener ? mq.addEventListener("change", handler)
                      : mq.addListener(handler);
  return () => {
    mq.removeEventListener ? mq.removeEventListener("change", handler)
                           : mq.removeListener(handler);
  };
}
