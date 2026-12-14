export const Experiences = () => {
    return (
        <section id="experiences" className={"px-4 xl:px-16 flex flex-col gap-8"}>
            <h4 className={"text-secondary/75 "}>Expériences</h4>
            <div className={"flex flex-col w-full"}>
                <h2 className={"font-bold text-[24px] xl:text-[40px]"}>3 années d’expérience.</h2>
                <p className={"text-secondary"}>Développeur Full-stack confirmé sur des environnements de production importants.</p>
            </div>
            <div className={"flex flex-col gap-8  border-l-2 border-secondary/25"}>

                {/** Safesanté **/}
                <div className={"flex flex-col pl-4"}>
                    <div className={"relative flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                        <h1 className={"text-2xl font-bold"}>Développeur Full-Stack (Angular/Java)</h1>
                        <p className={"xl:text-end font-extralight"}>Juillet 2025 - Aujourd'hui</p>
                        <div className={"absolute -left-6.25 top-2 w-4 h-4 bg-[#FFB23E] rounded-full"}></div>
                    </div>
                    <div className={"flex flex-wrap gap-2 items-center"}>
                        <p className={"text-[#FFB23E] font-bold"}>Safesanté</p>
                        <p>Temps plein - </p>
                        <p>Saint-Maur-des-Fossés, France</p>
                    </div>
                    <div className={"w-full pt-2"}>
                        <p className={"text-justify italic"}>
                            Secteur médical. J'ai dû relever de nombreux défis tels que le passage d'agrément ANS (Facturation, Ordonnance Numérique, Éthique...) et le déploiement en production de fonctionnalités pour un parc de plus de 200 tablettes Android en téléconsultation en pharmacie.
                        </p>
                    </div>
                    <ul className={"ml-4 pt-2"}>
                        <li>Gestion d'un parc de +200 tablettes Android pour la téléconsultation en pharmacie</li>
                        <li>Développement Backend Java sur Spring Boot et AWS</li>
                        <li>Développement Frontend avec Angular (Web) et Kotlin (Mobile)</li>
                        <li>Développement Frontend avec React Native</li>
                        <li>Développement et passage d'agrément de l'ANS (Facturation, Ordonnance Numérique, Éthique...)</li>
                        <li>Développement de flux automatisés (Selenium)</li>
                        <li>Optimisation de requêtes en base de données PostgreSQL (40 secondes → 200ms)</li>
                    </ul>
                </div>

                {/** Yaago **/}
                <div className={"flex flex-col pl-4"}>
                    <div className={"relative flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                        <h1 className={"text-2xl font-bold"}>Développeur Full-Stack (React Native/Java)</h1>
                        <p className={"xl:text-end font-extralight"}>Décembre 2024 - Juin 2025</p>
                        <div className={"absolute -left-6.25 top-2 w-4 h-4 bg-[#CFCFCF] rounded-full"}></div>
                    </div>
                    <div className={"flex flex-wrap gap-2 items-center"}>
                        <p className={"text-[#FFB23E] font-bold"}>Yaago</p>
                        <p>Temps plein - </p>
                        <p>Paris, France</p>
                    </div>
                    <div className={"w-full pt-2"}>
                        <p className={"text-justify italic"}>
                            Secteur hôtellerie. Conception et développement d'un SaaS mobile en React Native pour la gestion des conciergeries, avec un accent sur la rapidité de mise en production en 6 mois.
                        </p>
                    </div>
                    <ul className={"ml-4 pt-2"}>
                        <li>Conception et développement d'un SaaS en application mobile avec React Native pour la gestion des conciergeries</li>
                        <li>Développement Backend Java sur Spring Boot</li>
                        <li>Développement d'un logiciel de scraping pour générer des leads avec Python et Selenium</li>
                    </ul>
                </div>

                {/** Panjea Travel **/}
                <div className={"flex flex-col pl-4"}>
                    <div className={"relative flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                        <h1 className={"text-2xl font-bold"}>Freelance Développeur Full-Stack (SolidJS/NestJS)</h1>
                        <p className={"xl:text-end font-extralight"}>Septembre 2025 - Aujourd'hui</p>
                        <div className={"absolute -left-[25px] top-2 w-4 h-4 bg-[#CFCFCF] rounded-full"}></div>
                    </div>
                    <div className={"flex flex-wrap gap-2 items-center"}>
                        <p className={"text-[#FFB23E] font-bold"}>Panjea Travel</p>
                        <p>Freelance</p>
                    </div>
                    <div className={"w-full pt-2"}>
                        <p className={"text-justify italic"}>
                            Secteur voyage & tourisme. Conception et développement complet d'une application de rencontre entre voyageuses, de l'architecture à la mise en production.
                        </p>
                    </div>
                    <ul className={"ml-4 pt-2"}>
                        <li>Conception et développement d'une app de rencontre entre voyageuses</li>
                        <li>Développement Frontend avec SolidJS</li>
                        <li>Développement Backend avec NestJS</li>
                        <li>Gestion de la base de données PostgreSQL et déploiement sur Railway</li>
                    </ul>
                </div>

                {/** ETAS **/}
                <div className={"flex flex-col pl-4"}>
                    <div className={"relative flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                        <h1 className={"text-2xl font-bold"}>Apprenti Ingénieur Systèmes Embarqués</h1>
                        <p className={"xl:text-end font-extralight"}>Septembre 2023 - Mai 2024</p>
                        <div className={"absolute -left-6.25 top-2 w-4 h-4 bg-[#CFCFCF] rounded-full"}></div>
                    </div>
                    <div className={"flex flex-wrap gap-2 items-center"}>
                        <p className={"text-[#FFB23E] font-bold"}>ETAS</p>
                        <p>Temps plein - </p>
                        <p>Saint-Ouen</p>
                    </div>
                    <div className={"w-full pt-2"}>
                        <p className={"text-justify italic"}>
                            Développement de preuves de concept en systèmes embarqués (mesures, calibration, validation) et mise en place d'une chaîne d'intégration continue pour l'intégration de solutions logicielles.
                        </p>
                    </div>
                    <ul className={"ml-4 pt-2"}>
                        <li>Développement de preuves de concept : interfaces de mesure, de calibration et de validation</li>
                        <li>Participation à des projets pilotes</li>
                        <li>Mise en place d'une chaîne d'intégration continue (Jenkins, Maven, Git, Nexus)</li>
                        <li>Calcul distribué et SaaS (cloud computing)</li>
                        <li>Amélioration de processus</li>
                    </ul>
                </div>

                {/** NTI Solutions **/}
                <div className={"flex flex-col pl-4"}>
                    <div className={"relative flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                        <h1 className={"text-2xl font-bold"}>Apprenti Ingénieur Informatique</h1>
                        <p className={"xl:text-end font-extralight"}>Août 2021 - Janvier 2023</p>
                        <div className={"absolute -left-6.25 top-2 w-4 h-4 bg-[#CFCFCF] rounded-full"}></div>
                    </div>
                    <div className={"flex flex-wrap gap-2 items-center"}>
                        <p className={"text-[#FFB23E] font-bold"}>NTI Solutions</p>
                        <p>Temps plein - </p>
                        <p>Beauvais</p>
                    </div>
                    <div className={"w-full pt-2"}>
                        <p className={"text-justify italic"}>
                            Architecture des systèmes et réseaux, systèmes de surveillance et de sûreté. Maintenance et support des systèmes d'information critiques pour des clients grands comptes.
                        </p>
                    </div>
                    <ul className={"ml-4 pt-2"}>
                        <li>Maintenance et support des systèmes d'information critiques (Parc des Princes, Aéroports, Centre Hospitalier, Mairie...)</li>
                        <li>Architecture des systèmes et réseaux</li>
                        <li>Systèmes de surveillance et de sûreté</li>
                    </ul>
                </div>

            </div>
        </section>
    )
}