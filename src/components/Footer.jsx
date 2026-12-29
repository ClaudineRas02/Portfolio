import { useLanguage } from "../i18n/languageContext";
import { Phone } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="snap-start border-t border-line bg-page px-6 py-10 text-center text-fg">
      <p className=" text-sm text-footer md:text-lg">
        © 2026 Claudine Rasamimanana. {t.footer.rights}
      </p>
      <p className="mt-2 flex items-center justify-center gap-2 text-sm text-footer md:text-lg">
        <Phone size={16} className="text-footer" />
        <span>
          hanitraclaudine@gmail.com | +261 38 14 577 74 | +261 32 85 227 26{" "}
        </span>
      </p>
    </footer>
  );
}
