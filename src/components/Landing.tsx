import {ArrowDownToLine} from "lucide-react";
import {contact} from "../data/profile.ts";
import {KeyFacts} from "./KeyFacts.tsx";

type LandingProps = {
    onContact: () => void;
    onCv: () => void;
};

export const Landing = ({onContact, onCv}: LandingProps) => {
    return (
        <section className={"px-4 xl:px-16 flex flex-col items-center justify-center gap-8 w-full"}>
            <div className={"w-40 h-40 xl:w-52 xl:h-52 rounded-full overflow-hidden"}>
                <img src="pdp_fondbleu.jpg" alt="Tristan Dereigne" className={"w-full h-full object-cover object-[50%_20%]"}/>
            </div>
            <div className={"flex flex-col items-center justify-center w-full"}>
                <p className={"flex items-center gap-2 mb-4 text-sm"}>
                    <span className={"w-2 h-2 shrink-0 bg-brand rounded-full animate-pulse"}></span>
                    Recherche un CDI - Paris, Île-de-France
                </p>
                <h2 className={"text-[22px] xl:text-[32px] font-bold text-center"}>Développeur Full-Stack Java / Angular / React</h2>
                <h4 className={"font-thin text-center"}>Titre d’Expert en sécurité des développements informatiques</h4>
                <p className={"text-center mt-4 w-full xl:w-10/12"}>Je me définis comme un Architecte Logiciel, de la simple intégration web à la conception d'architectures complexes. Chez SafeSanté, je conçois et déploie des applications de santé où la protection des données est prioritaire. Ce qui me rend fier, c'est de créer des outils utiles et agréables pour ceux qui les utilisent.</p>
            </div>
            <div className={"flex flex-col sm:flex-row items-center justify-center w-full gap-4 xl:gap-6"}>
                <button onClick={onContact} className={"cursor-pointer flex justify-center items-center w-full sm:w-40 h-11 bg-secondary rounded-sm transition hover:scale-105"}>
                    <p className={"landing-contact-me"}>
                        Me Contacter
                    </p>
                </button>
                <a className={"flex justify-center items-center w-full sm:w-40 h-11 border-[0.5px] border-secondary/25 rounded-sm text-center transition hover:scale-105"} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                    <p>Linkedin</p>
                </a>
                <button onClick={onCv} className={"cursor-pointer flex justify-center items-center gap-1 w-full sm:w-40 h-11 border-[0.5px] border-secondary/25 rounded-sm text-[16px] text-center transition hover:scale-105"}>
                    <p>CV(PDF)</p>
                    <ArrowDownToLine width={16} height={16}/>
                </button>
            </div>
            <KeyFacts />
        </section>
    )
}
