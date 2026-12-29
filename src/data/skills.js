import {
  Cloud,
  Container,
  Database,
  FileTerminal,
  Server,
  ShieldCheck,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const skillGroups = [
  {
    id: "backend",
    icon: Server,
    title: { fr: "Développement backend", en: "Backend development" },
    description:
      { fr: "Développement d'API backend, logique serveur et architecture de services scalable.", en: "Backend API development, server logic and scalable service architecture." },
    chips: [
      "Node.js",
      "Express",
      "PHP",
      "Python",
      "API REST",
      "WebSocket",
      "MySQL/PostgreSQL",
      "Postman API Testing",
      "n8n",
    ],
  },
  {
    id: "git-workflows",
    icon: FaGithub,
    title: "Git & GitHub & GitLab",
    description:
      { fr: "Workflows Git avancés, GitHub Actions et bonnes pratiques de développement collaboratif.", en: "Advanced Git workflows, GitHub Actions and collaborative development best practices." },
    chips: [
      "Git",
      "GitHub Actions",
      "GitLab CI/CD",
      { fr: "Politiques de branches", en: "Branch policies" },
      { fr: "Workflows collaboratifs", en: "Collaborative workflows" },
    ],
  },
  {
    id: "code-quality",
    icon: ShieldCheck,
    title: { fr: "Tests & qualité de code", en: "Testing & code quality" },
    description:
      { fr: "Tests unitaires, linting et analyse automatique pour garder un code fiable et maintenable.", en: "Unit testing, linting and automated analysis to keep code reliable and maintainable." },
    chips: ["Jest", "React Testing Library", "ESLint", "SonarCloud"],
  },
  {
    id: "containers",
    icon: Container,
    title: { fr: "Docker & conteneurisation", en: "Docker & containerisation" },
    description:
      { fr: "Orchestration de conteneurs, builds multi-stage et bonnes pratiques de sécurité.", en: "Container orchestration, multi-stage builds and security best practices." },
    chips: ["Docker", "Docker Compose", { fr: "Sécurité des conteneurs", en: "Container security" }],
  },
  {
    id: "automation",
    icon: FileTerminal,
    title: { fr: "Automatisation & scripting", en: "Automation & scripting" },
    description:
      { fr: "Automatisation d'infrastructure, scripts de déploiement et orchestration de processus.", en: "Infrastructure automation, deployment scripts and process orchestration." },
    chips: ["Bash/Shell", "Python", "YAML/JSON", "Ansible"],
  },
];

export const interests = [
  {
    id: "backend",
    icon: Server,
    title: { fr: "Développement backend", en: "Backend development" },
    description: { fr: "Construire des applications serveur scalables et sécurisées.", en: "Building scalable and secure server applications." },
  },
  {
    id: "databases",
    icon: Database,
    title: { fr: "Gestion de bases de données", en: "Database management" },
    description: { fr: "Concevoir des bases relationnelles et NoSQL bien optimisées.", en: "Designing well-optimised relational and NoSQL databases." },
  },
  {
    id: "devops",
    icon: Cloud,
    title: "DevOps",
    description: { fr: "Déployer et gérer des applications avec des pipelines CI/CD.", en: "Deploying and managing applications with CI/CD pipelines." },
  },
  {
    id: "web-security",
    icon: ShieldCheck,
    title: { fr: "Sécurité web", en: "Web security" },
    description:
      { fr: "Bases OWASP, prévention XSS, injections SQL et bonnes pratiques de code sécurisé.", en: "OWASP basics, XSS and SQL injection prevention, and secure coding practices." },
  },
];
