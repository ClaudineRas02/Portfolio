import { Briefcase } from "lucide-react";

const experiences = [
  {
    id: "devops-projects",
    role: { fr: "Projets d'ingénierie DevOps", en: "DevOps engineering projects" },
    company: { fr: "Lab personnel / Projets d'équipe", en: "Personal lab / Team projects" },
    period: { fr: "2025 - aujourd'hui", en: "2025 - present" },
    summary:
      { fr: "Construction de workflows CI/CD sécurisés et de pipelines de déploiement reproductibles avec des outils orientés Linux. Focus sur la fiabilité, l'observabilité et l'automatisation entre environnements.", en: "Building secure CI/CD workflows and reproducible deployment pipelines with Linux-oriented tools. Focus on reliability, observability and automation across environments." },
    icon: Briefcase,
    highlights: [
      { title: "CI/CD", subtitle: "GitHub Actions pipelines" },
      { title: { fr: "Sécurité", en: "Security" }, subtitle: { fr: "Hardening & contrôles", en: "Hardening & checks" } },
      { title: { fr: "Observabilité", en: "Observability" }, subtitle: { fr: "Monitoring & alertes", en: "Monitoring & alerts" } },
      { title: "Collaboration", subtitle: { fr: "Livraison en équipe", en: "Team delivery" } },
    ],
  },
  {
    id: "backend-systems",
    role: { fr: "Stage backend & systèmes", en: "Backend & systems internship" },
    company: "Youth Computing",
    period: { fr: "sept. 2025 - déc. 2025", en: "Sept. 2025 - Dec. 2025" },
    summary:
      { fr: "Conception de services backend et de composants d'infrastructure avec de solides bases en design système et bases de données. L'accent est mis sur une architecture propre et des services maintenables.", en: "Design of backend services and infrastructure components with solid foundations in system design and databases. Emphasis on clean architecture and maintainable services." },
    icon: Briefcase,
    highlights: [
      { title: { fr: "API backend", en: "Backend API" }, subtitle: { fr: "Architecture de services", en: "Service architecture" } },
      { title: { fr: "Automatisation", en: "Automation" }, subtitle: { fr: "Scripts & outils", en: "Scripts & tooling" } },
      { title: "Performance", subtitle: { fr: "Débogage & optimisation", en: "Debugging & optimisation" } },
      { title: { fr: "Travail d'équipe", en: "Teamwork" }, subtitle: { fr: "Collaboration entre pairs", en: "Peer collaboration" } },
    ],
  },
  {
    id: "c3lf-mentor-treasurer",
    role: { fr: "Mentore & trésorière", en: "Mentor & treasurer" },
    company: "C3LF - Club Linux et Logiciels Libres de Fianarantsoa",
    period: { fr: "2025 - aujourd'hui", en: "2025 - present" },
    summary:
      { fr: "Accompagnement des étudiants dans la découverte de l'open source, de Linux et des pratiques de développement collaboratif. J'aide à organiser les activités du club, je mentore les membres sur des projets concrets et je contribue à la structure du club en tant que trésorière.", en: "Helping students discover open source, Linux and collaborative development practices. I help organise club activities, mentor members on real projects and contribute to running the club as treasurer." },
    icon: Briefcase,
    highlights: [
      { title: { fr: "Mentorat", en: "Mentoring" }, subtitle: { fr: "Onboarding open source", en: "Open source onboarding" } },
      { title: "Linux", subtitle: { fr: "Accompagnement pratique", en: "Hands-on support" } },
      { title: { fr: "Communauté", en: "Community" }, subtitle: { fr: "Ateliers & événements", en: "Workshops & events" } },
      { title: { fr: "Trésorerie", en: "Treasury" }, subtitle: { fr: "Suivi financier du club", en: "Club finance tracking" } },
    ],
  },
];

export default experiences;
