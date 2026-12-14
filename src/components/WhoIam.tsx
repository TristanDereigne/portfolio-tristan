export const WhoIam = () => {
    return (
        <section id="quisuisje" className={"px-16 py-16 flex bg-secondary gap-36"}>
            <div className={"flex flex-col w-1/2 gap-12"}>
                <h4 className={"text-primary/75"}>Qui suis-je ?</h4>
                <div className={"flex flex-col gap-8"}>
                    <h3 className={"text-[32px] text-primary text-justify font-bold"}>Salut, le plus important, <br/>c’est d’aimer ce qu’on fait.</h3>
                    <p className={"text-primary/50 text-justify"}>
                        Je suis fils unique, j’ai grandi à travers l’informatique depuis mon plus jeune âge, de la Gameboy à mes premiers développements logiciels en Visual Basic. Jusqu’à la création d’un serveur Minecraft réputé (+2000 utilisateurs, 200 en simultanés) à seulement 12 ans. Vous l’avez compris, j’ai toujours baigné dans un monde numérique. C’est devenu comme un second sens qui me permet de trouver la solution à n’importe quel problème informatique et de construire ce que je veux, peu importe le défi.
                        <br/><br/>
                        De plus, je vis avec ma compagne depuis plus de 4 ans, nous souhaitons nous marier et fonder une famille. J’aime partagé et voir le sourire de mes proches. A part le code j’aime jouer avec mon chien, m’occuper de mes plantes, bricoler l’appartement et la voiture. D’ailleurs, mes jeux vidéos préférés sont Civilizations 6 et Counter-Strike.
                        <br/><br/>
                        Je ne cesse d’être optimiste et déterminé dans tout ce que j’entreprends, est-ce de la naîveté ? Non, c’est simplement que “Ce qui ne me tue pas me rend plus fort”.
                    </p>
                </div>
            </div>
            <div className={"flex flex-col w-1/2 gap-12"}>
                <h4 className={"relative right-6 text-primary/75"}>Mon expertise</h4>
                <div className={"flex flex-col gap-8"}>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative right-6 font-bold text-primary"}>Backend & Architecture</h4>
                            <ul className={"text-primary/50"}>
                                <li>Java / Spring Boot, TypeScript, Bun et Node.js</li>
                                <li>PostgreSQL, Drizzle ORM, APIs REST, WebSockets et paiements (Stripe, PayPal)</li>
                                <li>Tests automatisés et qualité : TDD, JUnit, Mockito, Jest</li>
                            </ul>
                        </div>
                    </div>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative right-6 font-bold text-primary"}>Frontend & Mobile</h4>
                            <ul className={"text-primary/50"}>
                                <li>Applications Web avec Angular, React, Vite et Tailwind CSS</li>
                                <li>Développement mobile avec React Native (Expo et CLI)</li>
                                <li>Maquettage UI/UX sur Figma et tests End-to-End (E2E) avec Cypress</li>
                            </ul>
                        </div>
                    </div>
                    <div className={"flex flex-col gap-4"}>
                        <div className={"flex flex-col gap-2"}>
                            <h4 className={"relative right-6 font-bold text-primary"}>DevOps, Automatisation & Sécurité</h4>
                            <ul className={"text-primary/50"}>
                                <li>Linux, Git, AWS (EC2, S3, Route 53), CI/CD (Bitbucket Pipelines, GitHub Actions) et Python / Selenium</li>
                                <li>Sécurité applicative & cryptographie : protection SQLi, XSS, CSRF, Helmet, CSP, chiffrement (OWASP ZAP, Burp Suite, Nmap)</li>
                                <li>Conformité, réseaux et gestion des risques : agréments ANS, normes ISO 31000 / 25001, PRA</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}