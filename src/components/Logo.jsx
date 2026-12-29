import { logoPath, useTheme } from "../theme/themeContext";

// même « C » que l'icône d'onglet, accordé au thème
export default function Logo({ className = "h-10 w-10" }) {
  const { theme } = useTheme();

  return <img src={logoPath(theme)} alt="" className={className} />;
}
