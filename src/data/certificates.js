import pythonCert from "../assets/certs/python.webp";
import problemSolvingCert from "../assets/certs/problemSolving.webp";
import devopsCert from "../assets/certs/devops.webp";
import linuxCert from "../assets/certs/linux.webp";
import linuxScore from "../assets/certs/linuxScore.webp";
import delfB2 from "../assets/certs/delfB2.webp";
import delfB2Score from "../assets/certs/delfB2score.webp";
import huaweiCert from "../assets/certs/huawei.png";
import hciaOpenEuler from "../assets/certs/huawei/HCIA-openEuler V1.0 Course.png";
import hciaOpenGauss from "../assets/certs/huawei/HCIA-openGauss V2.0 Course.png";
import hcipOpenGauss from "../assets/certs/huawei/HCIP-openGauss V1.0 Course.png";
import openGaussDatabase from "../assets/certs/huawei/openGauss Database Technology and Applications.png";
import hcipOpeneuler from "../assets/certs/huawei/HCIP-openEuler V1.0 Course.png";

const certificates = [
  {
    id: "huawei-ict-academy",
    image: huaweiCert,
    alt: { fr: "Certificat de fin de formation Huawei ICT Academy", en: "Huawei ICT Academy course completion certificate" },
    title: "Huawei ICT Academy",
    description:
      { fr: "Parcours de formation Huawei ICT Academy autour de openEuler (OS de Huawei) et openGauss (SGBD de Huawei), avec des cours de niveau HCIA (Beginner) et HCIP(Intermediate) validés par un examen.", en: "Huawei ICT Academy training track on openEuler (Huawei's OS) and openGauss (Huawei's DBMS), with HCIA (beginner) and HCIP (intermediate) courses validated by an exam." },
    courses: [
      {
        id: "hcia-openeuler",
        title: "HCIA-openEuler V1.0",
        file: hciaOpenEuler,
      },
      {
        id: "hcia-opengauss",
        title: "HCIA-openGauss V2.0",
        file: hciaOpenGauss,
      },
      {
        id: "hcip-opengauss",
        title: "HCIP-openGauss V1.0",
        file: hcipOpenGauss,
      },
      {
        id: "hcip-openeuler",
        title: "HCIP-openEuler V1.0",
        file: hcipOpeneuler,
      },
      {
        id: "opengauss-database",
        title: "openGauss Database Technology and Applications",
        file: openGaussDatabase,
      },
    ],
  },
  {
    id: "linux-essentials",
    image: linuxCert,
    alt: { fr: "Certification Linux Essentials du Linux Professional Institute", en: "Linux Essentials certification from the Linux Professional Institute" },
    title: { fr: "Fondamentaux Linux", en: "Linux fundamentals" },
    description:
      { fr: "Certification internationale délivrée par le Linux Professional Institute, qui valide de bonnes bases en systèmes Linux, ligne de commande, gestion de fichiers et sécurité de base.", en: "International certification from the Linux Professional Institute, validating solid foundations in Linux systems, the command line, file management and basic security." },
    scoreImage: linuxScore,
    scoreAlt: { fr: "Relevé de score Linux Essentials", en: "Linux Essentials score report" },
  },
  {
    id: "devops",
    image: devopsCert,
    alt: { fr: "Certificat de formation DevOps et CI/CD", en: "DevOps and CI/CD training certificate" },
    title: { fr: "Fondamentaux DevOps", en: "DevOps fundamentals" },
    description:
      { fr: "Introduction aux concepts clés du DevOps : pipelines CI/CD, gestion de version avec GitLab et déploiement automatisé d'applications, avec un focus sur la coordination en équipe.", en: "Introduction to key DevOps concepts: CI/CD pipelines, version control with GitLab and automated application deployment, with a focus on team coordination." },
  },
  {
    id: "problem-solving",
    image: problemSolvingCert,
    alt: { fr: "Certificat en résolution de problèmes", en: "Problem-solving certificate" },
    title: { fr: "Résolution de problèmes", en: "Problem solving" },
    description:
      { fr: "Couvre les bases de la résolution de problèmes : pensée algorithmique, reconnaissance de patterns et modélisation logique. Axé sur des bases analytiques solides grâce à une pratique structurée et des exercices appliqués.", en: "Covers the basics of problem solving: algorithmic thinking, pattern recognition and logical modelling. Focused on solid analytical foundations through structured practice and applied exercises." },
  },
  {
    id: "python-development",
    image: pythonCert,
    alt: { fr: "Certificat en programmation Python", en: "Python programming certificate" },
    title: { fr: "Développement Python", en: "Python development" },
    description:
      { fr: "Valide les bases de Python pour le scripting, l'automatisation et le développement backend. Formation structurée autour d'exercices pratiques pour coder de manière fiable et scalable.", en: "Validates Python basics for scripting, automation and backend development. Structured training built around hands-on exercises to write reliable and scalable code." },
  },
  {
    id: "delf-b2",
    image: delfB2,
    alt: { fr: "DELF B2 - diplôme en cours d'obtention", en: "DELF B2 - diploma pending" },
    title: "DELF B2",
    description:
      { fr: "Diplôme d'études en langue française de niveau B2. Certification attestant d'un niveau intermédiaire avancé en français. Diplôme officiel en attente de délivrance.", en: "French language diploma at level B2, attesting to an upper-intermediate level of French. The official diploma has not been issued yet." },
    scoreImage: delfB2Score,
    scoreAlt: { fr: "Relevé de score DELF B2", en: "DELF B2 score report" },
  },
];

export default certificates;
