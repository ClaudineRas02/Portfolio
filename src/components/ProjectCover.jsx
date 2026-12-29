import { useLanguage } from "../i18n/languageContext";
import { Container, GitBranch, Server, ShieldCheck } from "lucide-react";

// couverture générique pour les projets sans capture d'écran publique
export default function ProjectCover({ project, className = "" }) {
  const { tr } = useLanguage();
  return (
    <div
      role="img"
      aria-label={tr(project.alt)}
      className={`flex flex-col items-center justify-center gap-4 border border-line-strong bg-panel px-6 text-center ${className}`}
    >
      <div className="flex items-center gap-3 text-accent">
        <GitBranch size={26} />
        <Container size={26} />
        <Server size={26} />
        <ShieldCheck size={26} />
      </div>
      <span className="about-title-sour-gummy text-3xl text-highlight">
        {tr(project.title)}
      </span>
      {project.category ? (
        <span className="text-xs uppercase tracking-[0.2em] text-muted">
          {tr(project.category)}
        </span>
      ) : null}
    </div>
  );
}
