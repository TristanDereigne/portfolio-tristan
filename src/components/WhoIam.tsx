import {leadershipFacts} from "../data/profile.ts";
import {skillGroups} from "../data/skills.ts";
import {SectionLabel} from "./SectionLabel.tsx";
import {Tag} from "./Tag.tsx";

export const WhoIam = () => {
    return (
        <section id="quisuisje" className={"px-4 py-8 xl:px-16 xl:py-16 flex flex-col xl:flex-row bg-secondary gap-16 xl:gap-36"}>
            <div className={"flex flex-col w-full xl:w-1/2 gap-8 xl:gap-12"}>
                <SectionLabel inverse>Qui suis-je ?</SectionLabel>
                <div className={"flex flex-col gap-8"}>
                    <h3 className={"text-[24px] xl:text-[32px] text-primary font-bold"}>Salut, le plus important, <br/>c’est d’aimer ce qu’on fait.</h3>
                    <p className={"text-primary/50 xl:text-justify"}>
                        J’ai grandi à travers l’informatique, de la Game Boy à mes premiers développements logiciels en Visual Basic. Jusqu’à la création d’un serveur Minecraft réputé (plus de 2 000 utilisateurs, 200 en simultané) à seulement 12 ans. Vous l’avez compris, j’ai toujours baigné dans un monde numérique. C’est devenu comme un second sens qui me permet de trouver la solution à des problèmes informatiques complexes et de construire ce que je souhaite, peu importe le défi.
                        <br/><br/>
                        Je vis avec ma compagne depuis plus de 4 ans. J’aime partager et voir le sourire de mes proches. À part le code, j’aime jouer avec mon chien, m’occuper de mes plantes, bricoler l’appartement et la voiture. Mes jeux vidéo préférés sont les RTS (Real Time Strategy) comme le dernier Defilade ou les 4X avec Civilization VI et des jeux qui demandent de la réactivité et des réflexes comme Counter-Strike. Je m'y amuse avec sang-froid et stratégie.
                        <br/><br/>
                        Je ne cesse d’être optimiste et déterminé dans tout ce que j’entreprends, est-ce de la naïveté ? Non, c'est ce qui me fait avancer.
                        <br/><br/>
                        Aujourd'hui, chez SafeSanté (téléconsultation et équipements de santé connectés), je participe à l'ensemble du cycle de développement jusqu'à la responsabilité du déploiement en production de mes livraisons.
                    </p>
                    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-primary/25"}>
                        {leadershipFacts.map((fact) => (
                            <div key={fact.value} className={"flex flex-col gap-1"}>
                                <p className={"text-[24px] font-extrabold text-primary leading-tight"}>{fact.value}</p>
                                <p className={"text-sm text-primary/50"}>{fact.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div id="competences" className={"flex flex-col w-full xl:w-1/2 gap-8 xl:gap-12"}>
                <SectionLabel inverse>Mon expertise</SectionLabel>
                <div className={"flex flex-col gap-8"}>
                    {skillGroups.map((group) => (
                        <div key={group.title} className={"flex flex-col gap-2"}>
                            <h4 className={"font-bold text-primary"}>{group.title}</h4>
                            <div className={"flex flex-wrap gap-2"}>
                                {group.main.map((skill) => (
                                    <Tag key={skill} inverse>{skill}</Tag>
                                ))}
                            </div>
                            <p className={"text-primary/50"}>{group.others}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
