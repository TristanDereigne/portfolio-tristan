import {Braces, ChevronDown, Moon} from "lucide-react";
import {ReactSVG} from "react-svg";

export const Header = () => {
    return (
        <header className={"px-16 pt-16 flex w-full justify-between items-center"}>
            <div className={"flex items-center justify-start gap-12"}>
                <div className={"flex items-center gap-2"}>
                    <Braces width={32} height={32} />
                    <h1 className={"text-[32px] font-bold"}>Tristan Dereigne</h1>
                </div>
                <nav className={"flex gap-6 text-[16px]"}>
                    <a href="#quisuisje" className={"transition hover:scale-105"}>Qui suis-je</a>
                    <a href="#quisuisje" className={"transition hover:scale-105"}>Compétences</a>
                    <a href="#experiences" className={"transition hover:scale-105"}>Expériences</a>
                </nav>
            </div>
            <div className={"flex items-center justify-end gap-2"}>
                <div className={"flex items-center gap-0.5"}>
                    <ReactSVG src={"fr_flag.svg"}/>
                    <ChevronDown strokeWidth={1} />
                </div>
                <Moon width={32} height={32} strokeWidth={1} />
            </div>
        </header>
    )
}