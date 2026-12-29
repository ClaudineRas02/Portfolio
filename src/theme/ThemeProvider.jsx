import { useEffect, useState } from "react";
import { readPreference, savePreference } from "../preferences";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_STORAGE_KEY,
  ThemeContext,
  logoPath,
} from "./themeContext";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    readPreference(THEME_STORAGE_KEY, THEMES, DEFAULT_THEME),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('link[rel="icon"]')
      ?.setAttribute("href", logoPath(theme));
    savePreference(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
