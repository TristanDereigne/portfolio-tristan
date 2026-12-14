import {ArrowDownToLine} from "lucide-react";

export const Landing = () => {
    return (
        <section className={"px-4 xl:px-16 flex flex-col items-center justify-center gap-8 w-full"}>
            <div className={"w-52 h-52 rounded-full overflow-hidden"}>
                <img src="pdp_fondbleu.jpg" alt="profil"/>
            </div>
            <div className={"flex flex-col items-center justify-center w-full"}>
                <h2 className={"text-[24px] xl:text-[32px] font-bold text-center"}>Développeur Full-Stack Java / Angular / React</h2>
                <h4 className={"font-thin text-center"}>Titre d’Expert en sécurité des développements informatiques</h4>
                <p className={"text-center mt-4 w-full xl:w-10/12"}>Je me définis comme un Architecte Logiciel, de la simple intégration web à la conception d'architectures complexes. Chez SafeSanté, je conçois et déploie des applications de santé où la protection des données est prioritaire. Ce qui me rend fier, c'est de créer des outils utiles et agréables pour ceux qui les utilisent.</p>
            </div>
            <div className={"flex flex-col xl:flex-row items-center justify-center w-full gap-6"}>
                <a className={"flex justify-center items-center w-34 h-8 bg-secondary rounded-sm"} href="https://www.linkedin.com/in/tristandereigne/" target="_blank" rel="noopener noreferrer">
                    <p className={"landing-contact-me"}>
                        Me Contacter
                    </p>
                </a>
                <a className={"flex justify-center items-center w-34 h-8  border-[0.5px] border-secondary/25 rounded-sm text-center transition scale-105"} href="https://www.linkedin.com/in/tristandereigne/" target="_blank" rel="noopener noreferrer">
                    <p>Linkedin</p>
                </a>
                <button className={"cursor-no-drop flex justify-center items-center gap-1 w-34 h-8  border-[0.5px] border-secondary/25 rounded-sm text-[16px] text-center"}>
                    <p>CV(PDF)</p>
                    <ArrowDownToLine width={16} height={16}/>
                </button>
            </div>
        </section>
    )
}