import {education} from "../data/profile.ts";
import {SectionLabel} from "./SectionLabel.tsx";

export const Education = () => {
    return (
        <section id="formation" className={"px-4 xl:px-16 flex flex-col gap-8"}>
            <SectionLabel>Formation</SectionLabel>
            <div className={"flex flex-col divide-y divide-secondary/25"}>
                {education.map((diploma) => (
                    <div key={diploma.title} className={"flex flex-col xl:flex-row xl:justify-between xl:items-baseline gap-x-8 py-4 first:pt-0 last:pb-0"}>
                        <div className={"flex flex-col"}>
                            <h3 className={"text-lg font-bold"}>{diploma.title}</h3>
                            <p>{diploma.details}</p>
                        </div>
                        {diploma.school && <p className={"font-extralight xl:text-end xl:whitespace-nowrap"}>{diploma.school}</p>}
                    </div>
                ))}
            </div>
        </section>
    )
}
