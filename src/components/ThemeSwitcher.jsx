import { Moon, Sun } from "lucide-react";
import { useLanguage } from "../i18n/languageContext";
import { useTheme } from "../theme/themeContext";

export default function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === "dark";

  return (
    <div className="flex items-center gap-2 text-fg">
      <Sun size={18} aria-hidden="true" />
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={t.darkMode}
        onClick={toggleTheme}
        className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
          isDark ? "bg-accent" : "bg-line-strong"
        }`}
      >
        <span
          className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            isDark ? "translate-x-5" : ""
          }`}
        />
      </button>
      <Moon size={18} aria-hidden="true" />
    </div>
  );
}
