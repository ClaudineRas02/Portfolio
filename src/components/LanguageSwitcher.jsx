import { Fragment } from "react";
import { LANGUAGES, useLanguage } from "../i18n/languageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher}
      className="flex items-center gap-1 rounded-full border border-line-strong bg-card p-1 text-sm font-bold text-fg-secondary"
    >
      {LANGUAGES.map((code, index) => (
        <Fragment key={code}>
          {index > 0 ? <span aria-hidden="true">/</span> : null}
          <button
            type="button"
            lang={code}
            aria-pressed={language === code}
            onClick={() => setLanguage(code)}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full uppercase transition ${
              language === code
                ? "bg-accent text-white"
                : "hover:text-accent"
            }`}
          >
            {code}
          </button>
        </Fragment>
      ))}
    </div>
  );
}
