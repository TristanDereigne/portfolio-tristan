export type Experience = {
    title: string;
    company: string;
    context: string;
    period: string;
    isCurrent?: boolean;
    highlights: string[];
    stack: string[];
};

export const experiences: Experience[] = [
    {
        title: "Développeur Full-Stack (Angular/Java)",
        company: "Safesanté",
        context: "Téléconsultation - Saint-Maur-des-Fossés",
        period: "Juillet 2025 - Aujourd'hui",
        isCurrent: true,
        highlights: [
            "Refonte du dashboard d'administration : responsive, mode sombre, rôles et permissions",
            "Refonte de la facturation pour l'agrément ANS : usine d'automates (régime obligatoire, mutuelles)",
            "Optimisation de requêtes PostgreSQL : de 40 secondes à 200 ms",
            "Responsable de mes déploiements en production : pipelines CI/CD, plateforme de documentation interne",
        ],
        stack: ["Java", "Spring Boot", "AWS", "Angular", "Kotlin", "React Native", "PostgreSQL", "Selenium", "Python", "SonarQube"],    },
    {
        title: "Développeur Full-Stack (React Native/Java)",
        company: "Yaago",
        context: "SaaS hôtellerie - Paris",
        period: "Décembre 2024 - Juin 2025",
        highlights: [
            "Refonte complète de l'application mobile (iOS, Android, Huawei) : choix de la stack, UI/UX, développement, mises en ligne",
            "Intégration au backend Spring Boot et à Firebase, développement web Angular, audit de code",
            "Outil de scraping pour la génération de leads",
        ],
        stack: ["React Native", "Java", "Spring Boot", "Firebase", "Angular", "Python", "Selenium"],
    },
    {
        title: "Développeur Full-Stack Freelance",
        company: "Indépendant",
        context: "Projets web, mobile et IA - Paris",
        period: "Novembre 2023 - Aujourd'hui",
        highlights: [
            "Application web complète pour snacksanakku.fr",
            "Écosystème mobile : 2 applications React Native et leur backend",
            "2 assistants IA conversationnels intégrés avec l'API OpenAI",
            "Panjea Travel : application de rencontre entre voyageuses, de l'architecture à la production",
        ],
        stack: ["Java", "Spring", "Vue.js", "React Native", "Node.js", "SolidJS", "NestJS", "PostgreSQL"],
    },
    {
        title: "Ingénieur Systèmes Embarqués (alternance)",
        company: "ETAS",
        context: "Systèmes embarqués - Saint-Ouen",
        period: "Septembre 2023 - Mai 2024",
        highlights: [
            "Preuves de concept : interfaces de mesure, de calibration et de validation",
            "Mise en place d'une chaîne d'intégration continue",
            "CTF sécurité 2024 : exploitation de vulnérabilités, cryptanalyse, stéganographie",
        ],
        stack: ["C", "Jenkins", "Maven", "Git", "Nexus"],
    },
    {
        title: "Ingénieur Informatique (alternance)",
        company: "NTI Solutions",
        context: "Systèmes, réseaux et sûreté - Beauvais",
        period: "Août 2021 - Janvier 2023",
        highlights: [
            "Maintenance et support de systèmes d'information critiques : Parc des Princes, aéroports, centre hospitalier, mairie",
            "Architecture des systèmes et réseaux, systèmes de surveillance et de sûreté",
        ],
        stack: ["Réseaux", "Systèmes", "Sûreté"],
    },
];
