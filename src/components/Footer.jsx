import { Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="snap-start border-t border-line bg-page px-6 py-10 text-center text-fg">
      <p className=" text-sm text-footer md:text-lg">© 2026 Claudine Rasamimanana. Tous droits réservés.</p>
      <p className="mt-2 flex items-center justify-center gap-2 text-sm text-footer md:text-lg">
        <Phone size={16} className="text-footer" />
        <span>hanitraclaudine@gmail.com | +261 38 14 577 74</span>
      </p>
    </footer>
  );
}
