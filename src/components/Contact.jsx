import { ArrowUpRight } from "lucide-react";

export default function Contact({
  icon,
  label,
  sublabel,
  href,
  className = "",
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group flex items-center justify-between gap-4 rounded-2xl border border-fg/10 bg-fg/5 px-4 py-4 text-fg shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition hover:border-accent/40 hover:bg-fg/8 ${className}`}
    >
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-fg/10 text-accent">
          {icon}
        </div>
        <div>
          <p className="text-sm font-semibold">{label}</p>
          <p className="text-xs text-muted">{sublabel}</p>
        </div>
      </div>
      <span className="text-faint transition group-hover:text-accent">
        <ArrowUpRight size={16} aria-hidden="true" />
      </span>
    </a>
  );
}
