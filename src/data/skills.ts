export type SkillGroup = {
    title: string;
    main: string[];
    others: string;
};

export const skillGroups: SkillGroup[] = [
    {
        title: "Backend & Architecture",
        main: ["Java", "Spring Boot", "Node.js", "Bun"],
        others: "NestJS, TypeScript, PostgreSQL, Drizzle ORM, API REST, WebSockets, paiements (Stripe, PayPal), notions de Rust",
    },
    {
        title: "Frontend & Mobile",
        main: ["Angular", "React", "React Native"],
        others: "Vue.js, Kotlin (Android), SolidJS, Vite, Tailwind CSS, Tauri, maquettage UI/UX sur Figma",
    },
    {
        title: "DevOps & Cloud",
        main: ["AWS", "Docker", "CI/CD"],
        others: "ECS, Fargate, EC2, S3, SQS, Route 53, Bitbucket Pipelines, GitHub Actions, Linux, Git",
    },
    {
        title: "Sécurité & Conformité",
        main: ["OWASP", "ANS", "HDS", "MFA"],
        others: "Protection contre les injections SQL, XSS et CSRF, Helmet, CSP, chiffrement (OWASP ZAP, Burp Suite, Nmap)",
    },
    {
        title: "Tests & Qualité",
        main: ["TDD", "JUnit", "SonarQube"],
        others: "Jest, Mockito, AssertJ, tests de bout en bout avec Cypress et Playwright",
    },
    {
        title: "Automatisation & IA",
        main: ["Selenium", "Python", "IA agentique"],
        others: "API OpenAI, Claude Code, IntelliJ IDEA, WebStorm, Android Studio",
    },
];
