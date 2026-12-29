// textes de l'interface ; les contenus (projets, certificats...) sont dans src/data
const fr = {
  documentTitle:
    "Claudine Rasamimanana | Apprenti Ingénieur DevOps & Développeuse Backend",
  languageSwitcher: "Choisir la langue",
  darkMode: "Mode sombre",
  nav: {
    home: "Accueil",
    about: "À propos",
    tools: "Compétences",
    certifications: "Certifications",
    projects: "Projets",
    awards: "Distinctions",
    experience: "Expériences",
  },
  hero: {
    greeting: "Bonjour, je suis",
    role: "Apprentie Testeuse QA & Ingénieur DevOps | Développeuse Backend",
  },
  home: {
    connect: "On échange ? →", downloadCv: "Télécharger le CV",
    cvFile: "cv/CV_Claudine.pdf",
  },
  resume: {
    curiosityTitle: "Curiosité",
    curiosity:
      "J'aime comprendre comment les systèmes fonctionnent en coulisses, de l'architecture backend et des bases de données jusqu'à l'infrastructure et la CI/CD, pour voir comment tout se connecte et passe à l'échelle.",
    sharingTitle: "Partage & progression",
    sharing:
      "J'aime mentorer, participer à des clubs tech, suivre des talks et relever des défis de programmation pour apprendre, progresser et partager avec les autres.",
  },
  connect: {
    close: "Fermer",
    available: "Ouverte aux opportunités",
    relations: "126 relations",
  },
  about: {
    title: "À propos de moi",
    cardTitle: "Qui suis-je ?",
    portraitAlt: "Portrait de Claudine",
    // **texte** = mis en valeur
    bio: [
      "Je suis étudiante en **troisième année** d'informatique à l'ENI Fianarantsoa, avec un vrai intérêt pour l'architecture système, le développement backend et **l'ingénierie d'infrastructure**. J'aime comprendre comment les applications tournent en coulisses, depuis les **systèmes Linux**, le réseau et les bases de données jusqu'à la logique backend et **l'automatisation**.",
      "",
      "Lors de ma première participation à la Huawei ICT Competition au niveau national, je me suis classée dans le **Top 10 national**. Cette expérience a renforcé ma discipline, ma résilience et ma capacité à rester performante sous pression.",
      "En mai 2026, j'ai obtenu la **2e place en algorithmique** lors d'une compétition organisée par EMIT STEM HUB.",
      "Et fin juillet 2026, j'ai obtenu la **2e place en algorithmique** lors d'une compétition organisée par le DSA Club de l'ENI Fianarantsoa, une belle confirmation de ma capacité à résoudre des problèmes complexes avec un temps limité.",
      "",
      "Aujourd'hui, je continue à renforcer mes compétences pratiques en Linux, backend et DevOps.",
    ].join("\n"),
  },
  skills: {
    interestsTitle: "Centres d'intérêt & savoir-faire",
    toolsTitle: "Outils & technologies",
  },
  certificates: {
    title: "Certifications",
    viewScore: "Voir le score",
    viewCertificates: (count) => `Voir les certificats (${count})`,
    obtained: (count) => `${count} certificats obtenus`,
    closeList: "Fermer la liste des certificats",
    closePreview: "Fermer l'aperçu",
    close: "Fermer",
    openImage: (name) => `Ouvrir ${name} en grand`,
  },
  projects: {
    title: "Projets",
    details: "Détails",
    private: "Projet privé — Réalisé en entreprise",
    viewRepo: "Voir le repo",
    whyNoLink: "Pourquoi aucun lien ?",
    close: "Fermer les détails du projet",
    privacyNote:
      "Pour des raisons de confidentialité professionnelle, le code source et les liens de démonstration de ce projet ne sont pas publics. Je reste toutefois disponible pour présenter et expliquer personnellement l'architecture, les choix techniques et les mécanismes DevOps mis en œuvre lors d'un échange.",
    challenge: "Le défi",
    contribution: "Ma contribution",
    inProgress: "En cours",
    impact: "Résultats & impact",
  },
  awards: { title: "Distinctions" },
  experience: { title: "Expériences" },
  footer: { rights: "Tous droits réservés." },
};

const en = {
  documentTitle:
    "Claudine Rasamimanana | DevOps Engineer Apprentice & Backend Developer",
  languageSwitcher: "Choose language",
  darkMode: "Dark mode",
  nav: {
    home: "Home",
    about: "About",
    tools: "Skills",
    certifications: "Certifications",
    projects: "Projects",
    awards: "Awards",
    experience: "Experience",
  },
  hero: {
    greeting: "Hello, I am",
    role: "Apprentice QA Tester & DevOps Engineer | Backend Developer",
  },
  home: {
    connect: "Let's talk →", downloadCv: "Download my CV",
    cvFile: "cv/CV_Claudine_EN.pdf",
  },
  resume: {
    curiosityTitle: "Curiosity",
    curiosity:
      "I like understanding how systems work behind the scenes, from backend architecture and databases to infrastructure and CI/CD, to see how everything connects and scales.",
    sharingTitle: "Sharing & growth",
    sharing:
      "I enjoy mentoring, joining tech clubs, attending talks and taking on programming challenges to learn, grow and share with others.",
  },
  connect: {
    close: "Close",
    available: "Open to opportunities",
    relations: "126 connections",
  },
  about: {
    title: "About me",
    cardTitle: "Who am I?",
    portraitAlt: "Portrait of Claudine",
    bio: [
      "I am a **third-year** computer science student at ENI Fianarantsoa, with a real interest in system architecture, backend development and **infrastructure engineering**. I like understanding how applications run behind the scenes, from **Linux systems**, networking and databases to backend logic and **automation**.",
      "",
      "In my first national Huawei ICT Competition, I ranked in the **national Top 10**. The experience strengthened my discipline, my resilience and my ability to perform under pressure.",
      "In May 2026, I took **2nd place in algorithmics** at a competition organised by EMIT STEM HUB.",
      "And at the end of July 2026, I took **2nd place in algorithmics** at a competition organised by the DSA Club of ENI Fianarantsoa, a nice confirmation of my ability to solve complex problems in limited time.",
      "",
      "Today, I keep strengthening my hands-on skills in Linux, backend and DevOps.",
    ].join("\n"),
  },
  skills: {
    interestsTitle: "Interests & know-how",
    toolsTitle: "Tools & technologies",
  },
  certificates: {
    title: "Certifications",
    viewScore: "View score",
    viewCertificates: (count) => `View certificates (${count})`,
    obtained: (count) => `${count} certificates earned`,
    closeList: "Close the certificate list",
    closePreview: "Close preview",
    close: "Close",
    openImage: (name) => `Enlarge ${name}`,
  },
  projects: {
    title: "Projects",
    details: "Details",
    private: "Private project — Built for a company",
    viewRepo: "View repo",
    whyNoLink: "Why is there no link?",
    close: "Close project details",
    privacyNote:
      "For professional confidentiality reasons, the source code and demo links of this project are not public. I am happy to walk you through the architecture, the technical choices and the DevOps mechanisms in person during a conversation.",
    challenge: "The challenge",
    contribution: "My contribution",
    inProgress: "In progress",
    impact: "Results & impact",
  },
  awards: { title: "Awards" },
  experience: { title: "Experience" },
  footer: { rights: "All rights reserved." },
};

export default { fr, en };
