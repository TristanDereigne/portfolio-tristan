export const WhoIam = () => {
    return (
        <section id="quisuisje" className={"px-4 py-8 xl:px-16 xl:py-16 flex flex-col xl:flex-row bg-secondary gap-16 xl:gap-36"}>
            <div className={"flex flex-col w-full xl:w-1/2 gap-12"}>
                <h4 className={"text-primary/75"}>Qui suis-je ?</h4>
                <div className={"flex flex-col gap-8"}>
                    <h3 className={"text-[24px] xl:text-[32px] text-primary text-justify font-bold"}>Salut, le plus important, <br/>c’est d’aimer ce qu’on fait.</h3>
                    <p className={"text-primary/50 text-justify"}>
                        J’ai grandi à travers l’informatique, de la Game Boy à mes premiers développements logiciels en Visual Basic. Jusqu’à la création d’un serveur Minecraft réputé (plus de 2 000 utilisateurs, 200 en simultané) à seulement 12 ans. Vous l’avez compris, j’ai toujours baigné dans un monde numérique. C’est devenu comme un second sens qui me permet de trouver la solution à des problèmes informatiques complexes et de construire ce que je souhaite, peu importe le défi.
                        <br/><br/>
                        Je vis avec ma compagne depuis plus de 4 ans. J’aime partager et voir le sourire de mes proches. À part le code, j’aime jouer avec mon chien, m’occuper de mes plantes, bricoler l’appartement et la voiture. Mes jeux vidéo préférés sont les RTS (Real Time Strategy) comme le dernier Defilade ou les 4X avec Civilization VI et des jeux qui demandent de la réactivité et des réflexes comme Counter-Strike. Je m'y amuse avec sang-froid et stratégie.
                        <br/><br/>
                        Je ne cesse d’être optimiste et déterminé dans tout ce que j’entreprends, est-ce de la naïveté ? Non, c'est ce qui me fait avancer.
                        <br/><br/>
                        Aujourd'hui, chez SafeSanté (téléconsultation et équipements de santé connectés), je participe à l'ensemble du cycle de développement jusqu'à la responsabilité du déploiement en production de mes livraisons.
                    </p>
                </div>
            </div>
            <div className={"flex flex-col w-full xl:w-1/2 gap-12"}>
                <h4 className={"relative xl:right-6 text-primary/75"}>Mon expertise</h4>
                <div className={"flex flex-col gap-8"}>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative xl:right-6 font-bold text-primary"}>Backend & Architecture</h4>
                            <ul className={"text-primary/50"}>
                                <li>Java (Spring Boot), TypeScript, Bun et Node.js, notions de Rust</li>
                                <li>PostgreSQL, Drizzle ORM, API REST, WebSockets et Paiements (Stripe, PayPal), MFA, Auth</li>
                                <li>Tests automatisés et qualité : TDD, JUnit, Mockito, AssertJ, Jest</li>
                            </ul>
                        </div>
                    </div>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative xl:right-6 font-bold text-primary"}>Frontend & Mobile</h4>
                            <ul className={"text-primary/50"}>
                                <li>Applications web avec Angular, React, Vite et Tailwind CSS</li>
                                <li>Développement mobile avec React Native (Expo ou CLI), Tauri</li>
                                <li>Maquettage UI/UX sur Figma et tests de bout en bout (E2E) avec Cypress et Playwright</li>
                            </ul>
                        </div>
                    </div>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative xl:right-6 font-bold text-primary"}>DevOps, Automatisation & Sécurité</h4>
                            <ul className={"text-primary/50"}>
                                <li>Linux, Git, AWS (ECS, Fargate, EC2, S3, Route 53), CI/CD (Bitbucket Pipelines, GitHub Actions), Python et Selenium</li>
                                <li>Sécurité applicative & cryptographie : protection contre les injections SQL, XSS et CSRF, Helmet, CSP, chiffrement (OWASP ZAP, Burp Suite, Nmap)</li>
                                <li>Conformité, réseaux et gestion des risques : référentiels ANS, certification HDS</li>
                                <li>IA agentique, Claude Code, IntelliJ IDEA, WebStorm, Android Studio</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}