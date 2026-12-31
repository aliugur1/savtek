const EVENT = "savtek-theme";

export const isDarkTheme = () => document.documentElement.getAttribute("data-theme") === "dark";

function apply(dark) {
  if (dark) document.documentElement.setAttribute("data-theme", "dark");
  else document.documentElement.removeAttribute("data-theme");
}

export function initTheme() {
  const saved = localStorage.getItem("theme");
  apply(saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
}

export function toggleTheme() {
  const dark = !isDarkTheme();
  apply(dark);
  localStorage.setItem("theme", dark ? "dark" : "light");
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeTheme(callback) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
