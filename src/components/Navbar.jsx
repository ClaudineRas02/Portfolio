import { useEffect, useState } from "react";
import ThemeSwitcher from "./ThemeSwitcher";

const NAV_LINKS = [
  { id: "home", label: "Accueil" },
  { id: "about", label: "À propos", className: "hidden md:flex" },
  { id: "tools", label: "Compétences" },
  { id: "certifications", label: "Certifications" },
  { id: "projects", label: "Projets" },
  { id: "awards", label: "Distinctions" },
  { id: "experience", label: "Expériences" },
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

  const linkClass = (hash) =>
    `cursor-pointer whitespace-nowrap hover:text-accent ${
      activeHash === hash ? "text-accent" : "text-fg"
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-page text-fg border-b border-line z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center xl:justify-between items-center gap-x-6 gap-y-3 px-4 md:px-6 py-3 md:py-5">
        {/* Logo + Name */}
        <div className="hidden xl:flex items-center gap-3">
          <div className="bg-accent w-10 h-10 flex items-center justify-center rounded-lg font-bold text-white">
            R
          </div>
          <span className="text-xl font-semibold">Claudine</span>
        </div>

        {/* Nav Links */}
        <ul className="order-last xl:order-none flex w-full xl:w-auto flex-wrap justify-center gap-x-5 lg:gap-x-7 gap-y-2 text-sm font-medium">
          {NAV_LINKS.map(({ id, label, className }) => (
            <li key={id} className={className}>
              <a href={`#${id}`} className={linkClass(`#${id}`)}>
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Préférences */}
        <div className="flex items-center gap-4">
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
