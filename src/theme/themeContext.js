import { createContext, useContext } from "react";

export const THEMES = ["dark", "light"];
export const DEFAULT_THEME = "dark";
export const THEME_STORAGE_KEY = "portfolio-theme";

export const logoPath = (theme) => `/favicon-${theme}.svg`;

export const ThemeContext = createContext({
  theme: DEFAULT_THEME,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
