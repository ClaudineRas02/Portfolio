import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/languageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import ThemeSwitcher from "./ThemeSwitcher";

const NAV_LINKS = [
  { id: "home" },
  { id: "about", className: "hidden md:flex" },
  { id: "tools" },
  { id: "certifications" },
  { id: "projects" },
  { id: "awards" },
  { id: "experience" },
];

const Navbar = () => {
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const updateHash = () => {
      setActiveHash(window.location.hash || "#home");
    };

    updateHash();
    window.addEventListener("hashchange", updateHash);
    return () => window.removeEventListener("hashchange", updateHash);
  }, []);

  const { t } = useLanguage();

  const linkClass = (hash) =>
    `cursor-pointer whitespace-nowrap hover:text-accent ${
      activeHash === hash ? "text-accent" : "text-fg"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-page text-fg border-b border-line z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center xl:justify-between items-center gap-x-6 gap-y-3 px-4 md:px-6 py-3 md:py-5">
        {/* Logo + Name */}
        <div className="hidden xl:flex items-center gap-3">
          <Logo />
          <span className="text-xl font-semibold">Claudine</span>
        </div>

        {/* Nav Links */}
        <ul className="order-last xl:order-none flex w-full xl:w-auto flex-wrap justify-center gap-x-5 lg:gap-x-7 gap-y-2 text-sm font-medium">
          {NAV_LINKS.map(({ id, className }) => (
            <li key={id} className={className}>
              <a href={`#${id}`} className={linkClass(`#${id}`)}>
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>

        {/* Préférences : langue et thème */}
        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
