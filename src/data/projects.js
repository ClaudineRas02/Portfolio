import portfolioImage from "../assets/projects/portfolio.png";
import certManagerImage from "../assets/projects/certmanager_mobile.png";
import numicampImage from "../assets/projects/numicamp.png";
import popquizzImage from "../assets/projects/popquizz.png";
import altioraImage from "../assets/projects/altiora_cm.png";
export const projects = [
  {
    id: "cm-altiora",
    isPrivate: true,
    alt: { fr: "Couverture du projet CM Altiora", en: "CM Altiora project cover" },
    title: "CM Altiora",
    category: { fr: "Stage DevOps / QA", en: "DevOps / QA internship" },
    company: "Altiora Prest",
    period: { fr: "Depuis septembre 2026", en: "Since September 2026" },
    challenge:
      { fr: "Mettre en place une chaîne de livraison automatisée pour une application web multiservice (React, Laravel, PostgreSQL, n8n), avec des environnements de préproduction et de production bien séparés, des tests à chaque étape et une infrastructure sécurisée et supervisée. L'application métier est développée par l'équipe ; mon rôle porte sur l'infrastructure, l'automatisation et la qualité.", en: "Set up an automated delivery chain for a multi-service web application (React, Laravel, PostgreSQL, n8n), with clearly separated pre-production and production environments, tests at every stage and a secured, monitored infrastructure. The business application is built by the team; my role covers infrastructure, automation and quality." },
    contribution: [
      { fr: "Conception et configuration d'une infrastructure qui sépare le Runner GitLab, la PREPROD et la PROD.", en: "Designed and configured an infrastructure that separates the GitLab Runner, PREPROD and PROD." },
      { fr: "Automatisation de la configuration des serveurs et des déploiements avec Ansible.", en: "Automated server configuration and deployments with Ansible." },
      { fr: "Conteneurisation et intégration des services applicatifs avec Docker Compose.", en: "Containerised and integrated the application services with Docker Compose." },
      { fr: "Pipelines GitLab CI/CD avec tests, contrôles qualité et publication des images.", en: "GitLab CI/CD pipelines with tests, quality checks and image publishing." },
      { fr: "Intégration de PHPUnit, Vitest, des outils de lint et de SonarQube Cloud dans les pipelines.", en: "Integrated PHPUnit, Vitest, linting tools and SonarQube Cloud into the pipelines." },
      { fr: "Démarche QA : matrice de tests, scénarios fonctionnels, tests API, smoke tests et contrôles de non-régression.", en: "QA approach: test matrix, functional scenarios, API tests, smoke tests and non-regression checks." },
      { fr: "Gestion des versions applicatives avec des tags reliés aux commits Git.", en: "Application versioning with tags linked to Git commits." },
      { fr: "Configuration du reverse proxy Nginx, du HTTPS/TLS et des accès via Cloudflare.", en: "Configured the Nginx reverse proxy, HTTPS/TLS and access through Cloudflare." },
      { fr: "Sécurisation des configurations avec les variables GitLab, Ansible Vault et une gestion propre des secrets.", en: "Secured configurations with GitLab variables, Ansible Vault and clean secrets management." },
    ],
    inProgress: [
      { fr: "Mécanismes de sauvegarde, de monitoring (Netdata) et de vérification de disponibilité : mis en place en partie, encore en cours de consolidation.", en: "Backup, monitoring (Netdata) and availability checks: partly in place, still being consolidated." },
    ],
    impact: [
      { fr: "Chaque livraison suit le même chemin : tests, contrôle qualité, image, puis déploiement sur l'environnement visé.", en: "Every delivery follows the same path: tests, quality check, image, then deployment to the target environment." },
      { fr: "La PREPROD permet de valider une version avant qu'elle n'arrive en PROD.", en: "PREPROD makes it possible to validate a version before it reaches PROD." },
      { fr: "Des configurations reproductibles et versionnées, sans secrets en clair dans les dépôts.", en: "Reproducible, versioned configurations, with no plain-text secrets in the repositories." },
    ],
    chips: [
      "GitLab CI/CD",
      "GitLab Runner",
      "Docker Compose",
      "Ansible",
      "Nginx",
      "SonarQube Cloud",
      "Cloudflare",
      "Linux",
    ],
    image: altioraImage,
  },
  {
    id: "devops-portfolio",
    image: portfolioImage,
    alt: { fr: "Portfolio personnel avec projets DevOps et full-stack", en: "Personal portfolio with DevOps and full-stack projects" },
    title: { fr: "Portfolio personnel", en: "Personal portfolio" },
    company: { fr: "Projet personnel pour présenter mon parcours", en: "Personal project to present my background" },
    period: "2026",
    challenge:
      { fr: "Construire un portfolio personnel soigné, rapide et clair, qui présente au même endroit mes compétences en développement, DevOps et sécurité.", en: "Build a polished, fast and clear personal portfolio that brings my development, DevOps and security skills together in one place." },
    contribution: [
      { fr: "Création d'une interface responsive avec React et Vite, sections réutilisables, animations d'apparition et assets visuels optimisés.", en: "Built a responsive interface with React and Vite, with reusable sections, reveal animations and optimised visual assets." },
      { fr: "Ajout de contrôles qualité automatisés avec GitHub Actions, tests, linting et structure adaptée à SonarCloud.", en: "Added automated quality checks with GitHub Actions, tests, linting and a SonarCloud-ready structure." },
      { fr: "Organisation des compétences, certifications, distinctions et projets dans un parcours clair avec une navigation fluide entre les sections.", en: "Organised skills, certifications, awards and projects into a clear journey with smooth navigation between sections." },
    ],
    impact: [
      { fr: "Un portfolio prêt à évoluer au fil des nouveaux projets et certifications.", en: "A portfolio ready to grow with new projects and certifications." },
      { fr: "Meilleures performances grâce au chargement lazy des sections.", en: "Better performance thanks to lazy loading of sections." },
    ],
    githubUrl: "https://github.com/ClaudineRas02/Portfolio",
    chips: ["React", "TailwindCSS", "GitHub Actions", "SonarCloud", "Vercel"],
  },
  {
    id: "numicamp-platform",
    image: numicampImage,
    period: "2025",
    company: { fr: "Stage Backend Web chez Youth Computing", en: "Web backend internship at Youth Computing" },

    alt: { fr: "Tableau de bord de la plateforme d'orientation numérique NumiCamp", en: "Dashboard of the NumiCamp digital guidance platform" },
    title: { fr: "Plateforme NumiCamp", en: "NumiCamp platform" },
    challenge:
      { fr: "Construire une plateforme backend scalable pour aider les jeunes à découvrir les métiers du numérique, les organisations et les opportunités d'apprentissage via un système centralisé et porté par la communauté.", en: "Build a scalable backend platform helping young people discover digital careers, organisations and learning opportunities through a centralised, community-driven system." },
    contribution: [
      { fr: "Conception et développement de fonctionnalités backend avec Node.js, Express et MySQL, en architecture en couches (routes, services, modèles, middleware).", en: "Designed and built backend features with Node.js, Express and MySQL, using a layered architecture (routes, services, models, middleware)." },
      { fr: "Mise en place d'API REST pour l'authentification, les publications, les organisations, les commentaires, les retours utilisateurs et la gestion de profils.", en: "Set up REST APIs for authentication, posts, organisations, comments, user feedback and profile management." },
      { fr: "Renforcement de la fiabilité backend avec les standards ESLint, des tests unitaires Jest, une meilleure gestion d'erreurs et l'analyse statique SonarCloud.", en: "Strengthened backend reliability with ESLint standards, Jest unit tests, better error handling and SonarCloud static analysis." },
      { fr: "Création de pipelines CI/CD avec GitLab CI pour le linting, les tests, l'analyse qualité et la génération d'images Docker.", en: "Created CI/CD pipelines with GitLab CI for linting, tests, quality analysis and Docker image builds." },
      { fr: "Travail sur une infrastructure orientée déploiement avec load balancing HAProxy, keepalived, nginx et NFS dans un environnement de lab réseau Linux.", en: "Worked on a deployment-oriented infrastructure with HAProxy load balancing, keepalived, nginx and NFS in a Linux network lab." },
    ],
    impact: [
      { fr: "Meilleure maîtrise du développement backend sécurisé, surtout l'authentification JWT, le contrôle d'accès par rôles et les routes API protégées.", en: "Better command of secure backend development, especially JWT authentication, role-based access control and protected API routes." },
      { fr: "Collaboration backend/frontend plus fluide grâce à l'intégration d'API, aux tests et au débogage.", en: "Smoother backend/frontend collaboration through API integration, testing and debugging." },
      { fr: "Exploration d'environnements réseau Linux avec HAProxy et stockage partagé, avec une vraie compréhension des enjeux de synchronisation, de cohérence et de gestion multi-serveurs.", en: "Explored Linux network environments with HAProxy and shared storage, gaining a real understanding of synchronisation, consistency and multi-server management." },
    ],
    githubUrl: "https://gitlab.com/numicamp-infra",
    chips: [
      "Node.js",
      "Express",
      "MySQL",
      "Jest",
      "ESLint",
      "SonarCloud",
      "GitLab CI/CD",
      "Docker",
      "HAProxy",
      "Load balancing",
      "HTTPS",
    ],
  },
  {
    id: "certmanager-mobile",
    image: certManagerImage,
    company: { fr: "Projet académique ENI Fianarantsoa", en: "Academic project, ENI Fianarantsoa" },
    period: "2026",
    alt: { fr: "Application mobile de gestion de certificats SSL/TLS", en: "Mobile application for managing SSL/TLS certificates" },
    title: { fr: "Gestionnaire de certificats SSL/TLS", en: "SSL/TLS certificate manager" },
    challenge:
      { fr: "Les workflows de certificats deviennent vite difficiles à suivre quand la génération, l'expiration, la révocation et la hiérarchie des CA sont gérées manuellement.", en: "Certificate workflows quickly become hard to follow when generation, expiry, revocation and the CA hierarchy are handled manually." },
    contribution: [
      { fr: "Développement d'API backend pour générer des certificats SSL/TLS via l'intégration d'OpenSSL avec Node.js et Express.", en: "Built backend APIs generating SSL/TLS certificates by integrating OpenSSL with Node.js and Express." },
      { fr: "Mise en place de la gestion des Root CA et Intermediate CA, des workflows de signature, de l'import/export et de l'upload/download de fichiers de certificats.", en: "Implemented Root CA and Intermediate CA management, signing workflows, import/export and certificate file upload/download." },
      { fr: "Création de fonctionnalités pour lister les certificats, visualiser la chaîne de confiance CA, gérer les révocations et suivre les expirations avec PostgreSQL.", en: "Created features to list certificates, view the CA chain of trust, manage revocations and track expiry with PostgreSQL." },
    ],
    impact: [
      { fr: "Meilleure compréhension des certificats TLS/SSL, de l'architecture PKI, de la révocation, des workflows CSR et des chaînes de confiance CA.", en: "Better understanding of TLS/SSL certificates, PKI architecture, revocation, CSR workflows and CA chains of trust." },
      { fr: "Expérience pratique avec OpenSSL et Node.js pour générer, signer, stocker et gérer des certificats via des API backend.", en: "Hands-on experience with OpenSSL and Node.js to generate, sign, store and manage certificates through backend APIs." },
    ],
    githubUrl: "https://github.com/ClaudineRas02/pki-backend",
    chips: ["React Native", "Node.js", "Express", "PostgreSQL", "OpenSSL"],
  },
  {
    id: "pop-quizz",
    image: popquizzImage,
    period: "2026",
    company: { fr: "Projet des mentors C3LF", en: "Project by the C3LF mentors" },

    alt: { fr: "Application de quiz Pop-Quizz avec son pipeline CI/CD et son déploiement automatisé", en: "Pop-Quizz quiz application with its CI/CD pipeline and automated deployment" },
    title: "Pop-Quizz",
    challenge:
      { fr: "Contribuer au développement d'une application de quiz utilisée par des utilisateurs réels, et mettre en place un workflow CI/CD traçable qui sépare la construction des versions de leur déploiement.", en: "Contribute to a quiz application used by real users, and set up a traceable CI/CD workflow that separates building versions from deploying them." },
    contribution: [
      { fr: "Participation au développement backend de l'application, en collaboration avec l'équipe, du code jusqu'à la mise en production.", en: "Took part in the backend development of the application with the team, from code to production." },
      { fr: "Mise en place de pipelines GitHub Actions avec linting, tests unitaires Jest et analyse statique SonarQube / SonarCloud avant chaque build.", en: "Set up GitHub Actions pipelines with linting, Jest unit tests and SonarQube / SonarCloud static analysis before every build." },
      { fr: "Construction d'images Docker versionnées par SHA de commit et publiées sur Docker Hub, pour relier chaque image au code qui l'a produite.", en: "Built Docker images versioned by commit SHA and published to Docker Hub, linking each image to the code that produced it." },
      { fr: "Création d'un workflow de déploiement manuel (workflow_dispatch) qui transmet les versions choisies à Ansible pour déployer sur la VM.", en: "Created a manual deployment workflow (workflow_dispatch) that passes the chosen versions to Ansible to deploy on the VM." },
    ],
    impact: [
      { fr: "Application utilisée par une dizaine d'utilisateurs réels.", en: "Application used by around ten real users." },
      { fr: "Déploiements traçables et reproductibles : on sait à tout moment quelles versions du frontend et du backend sont en production.", en: "Traceable, reproducible deployments: we always know which frontend and backend versions are in production." },
      { fr: "Séparation claire entre CI, registry et déploiement, avec une décision humaine explicite avant chaque mise en production.", en: "Clear separation between CI, registry and deployment, with an explicit human decision before every production release." },
    ],
    githubUrl: "https://github.com/orgs/POP-QUIZZ/repositories",
    chips: [
      "Docker",
      "GitHub Actions",
      "Ansible",
      "Jest",
      "SonarCloud",
      "Linux",
    ],
  },
];
