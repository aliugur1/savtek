import { useSyncExternalStore } from "react";
import { isDarkTheme, subscribeTheme, toggleTheme } from "../lib/theme";
import "../styles/navbar.css";

const ThemeToggle = () => {
  const isDark = useSyncExternalStore(subscribeTheme, isDarkTheme);

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Temayı Değiştir"
      title={isDark ? "Açık Temaya Geç" : "Koyu Temaya Geç"}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
};

export default ThemeToggle;
