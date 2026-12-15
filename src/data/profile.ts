export const contact = {
    email: "tristandereigne@gmail.com",
    phone: "06 18 68 58 06",
    phoneHref: "tel:+33618685806",
    linkedin: "https://www.linkedin.com/in/tristandereigne/",
    cv: "/cv-tristan-dereigne.pdf",
};

export type KeyFact = {
    value: string;
    label: string;
};

export const keyFacts: KeyFact[] = [
    {
        value: "×200",
        label: "plus rapide : des requêtes PostgreSQL passées de 40 s à 200 ms en production",
    },
    {
        value: "Dev → Prod",
        label: "responsable de mes déploiements sur une plateforme de milliers de téléconsultations par mois",
    },
    {
        value: "Agrément ANS",
        label: "dont une usine d'automates de facturation médicale",
    },
];

export const leadershipFacts: KeyFact[] = [
    {
        value: "200 personnes",
        label: "réunies pour un événement, en tant que président d'association à l'UTC",
    },
    {
        value: "2 000 joueurs",
        label: "sur le serveur Minecraft que j'ai créé à 12 ans",
    },
];

export type Diploma = {
    title: string;
    details: string;
    school?: string;
};

export const education: Diploma[] = [
    {
        title: "Mastère Développeur Full-Stack (Bac+5)",
        details: "Titre d'Expert en sécurité des développements informatiques, en alternance",
        school: "LiveCampus, 2024 - 2027",
    },
    {
        title: "Cycle ingénieur informatique",
        details: "Formation d'ingénieur en alternance",
        school: "UTC Compiègne, 2021 - 2023",
    },
    {
        title: "Classe préparatoire",
        details: "4e de promotion",
        school: "2019 - 2021",
    },
    {
        title: "Bac STI2D",
        details: "Mention Très bien",
        school: "2019",
    },
];
