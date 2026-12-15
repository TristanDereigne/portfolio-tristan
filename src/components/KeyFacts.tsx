import {keyFacts} from "../data/profile.ts";

export const KeyFacts = () => {
    return (
        <div className={"grid w-full grid-cols-1 xl:grid-cols-3 gap-8 pt-4 xl:pt-8"}>
            {keyFacts.map((fact, index) => (
                <div key={fact.value} className={"flex flex-col items-center gap-1 text-center animate-fade-up motion-reduce:animate-none"} style={{animationDelay: `${index * 150}ms`}}>
                    <p className={"text-[28px] xl:text-[36px] font-extrabold leading-tight"}>{fact.value}</p>
                    <p className={"max-w-xs text-sm text-secondary/75"}>{fact.label}</p>
                </div>
            ))}
        </div>
    )
}
