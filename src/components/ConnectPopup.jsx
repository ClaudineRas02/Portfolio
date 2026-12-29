import { useLanguage } from "../i18n/languageContext";
import { socials } from "../data/socials";
import Contact from "./Contact";
import Logo from "./Logo";

export default function ConnectPopup({ onClose }) {
  const { t, tr } = useLanguage();
  return (
    <section className="w-full max-w-xl rounded-[28px] border border-fg/10 bg-linear-to-br from-modal via-panel to-panel p-6 text-fg shadow-[0_30px_60px_rgba(0,0,0,0.45)]">
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo className="h-14 w-14" />
          <div>
            <h3 className="text-lg font-semibold">Claudine Rasamimanana</h3>
          </div>
        </div>
        <button
          type="button"
          aria-label={t.connect.close}
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-fg/10 text-fg-secondary transition hover:border-accent/40 hover:text-accent"
        >
          x
        </button>
      </header>

      <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-faint">
        <span className="h-2 w-2 rounded-full bg-accent" />
        {t.connect.available}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {socials.map(({ id, icon: Icon, label, sublabel, href, cardClassName }) => (
          <Contact
            key={id}
            icon={<Icon size={18} />}
            label={label}
            sublabel={tr(sublabel)}
            href={href}
            className={cardClassName}
          />
        ))}
      </div>
    </section>
  );
}
