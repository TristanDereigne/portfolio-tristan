import {experiences} from "../data/experiences.ts";
import {SectionLabel} from "./SectionLabel.tsx";
import {Tag} from "./Tag.tsx";

export const Experiences = () => {
    return (
        <section id="experiences" className={"px-4 xl:px-16 flex flex-col gap-8"}>
            <SectionLabel>Expériences</SectionLabel>
            <div className={"flex flex-col w-full"}>
                <h2 className={"font-bold text-[24px] xl:text-[40px]"}>3 années d’expérience.</h2>
                <p className={"text-secondary"}>Développeur Full-stack confirmé sur des environnements de production importants.</p>
            </div>
            <div className={"flex flex-col gap-10"}>
                {experiences.map((experience, index) => {
                    const isLast = index === experiences.length - 1;

                    return (
                        <article key={experience.company} className={"relative flex flex-col pl-7"}>
                            <div className={`absolute left-0 top-2 w-4 h-4 rounded-full ${experience.isCurrent ? "bg-brand" : "bg-[#CFCFCF]"}`}></div>
                            {!isLast && <div className={"absolute left-[7px] top-6 -bottom-12 w-0.5 bg-secondary/25"}></div>}
                            <div className={"flex flex-col xl:flex-row xl:justify-between xl:items-center"}>
                                <h3 className={"text-xl xl:text-2xl font-bold"}>{experience.title}</h3>
                                <p className={"xl:text-end font-extralight"}>{experience.period}</p>
                            </div>
                            <div className={"flex flex-wrap gap-x-2 items-center"}>
                                <p className={"text-accent font-bold"}>{experience.company}</p>
                                <p>{experience.context}</p>
                            </div>
                            <ul className={"ml-4 pt-2"}>
                                {experience.highlights.map((highlight) => (
                                    <li key={highlight}>{highlight}</li>
                                ))}
                            </ul>
                            <div className={"flex flex-wrap gap-2 pt-3"}>
                                {experience.stack.map((technology) => (
                                    <Tag key={technology}>{technology}</Tag>
                                ))}
                            </div>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}
