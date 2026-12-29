import {
  FaFacebook,
  FaGithub,
  FaGitlab,
  FaLinkedin,
  FaPhone,
} from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

// source unique des contacts : section « À propos » et fenêtre « On échange ? »
export const socials = [
  {
    id: "facebook",
    label: "Facebook",
    sublabel: "Claudine R.",
    icon: FaFacebook,
    href: "https://www.facebook.com/claudine.rasamimanana",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    sublabel: { fr: "126 relations", en: "126 connections" },
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/claudinerasamimanana/",
    cardClassName: "border-[#1f6feb]/40 bg-linkedin hover:border-[#1f6feb]",
  },
  {
    id: "github",
    label: "GitHub",
    sublabel: "claudine-r",
    icon: FaGithub,
    href: "https://github.com/ClaudineRas02",
  },
  {
    id: "gitlab",
    label: "GitLab",
    sublabel: "claudine-r",
    icon: FaGitlab,
    href: "https://gitlab.com/hanitraclaudine",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    sublabel: "+261 32 85 227 26",
    icon: FaPhone,
    href: "https://wa.me/261328522726",
  },
  {
    id: "mail",
    label: "Mail",
    sublabel: "hanitraclaudine",
    icon: IoIosMail,
    href: "mailto:hanitraclaudine@gmail.com",
  },
];
