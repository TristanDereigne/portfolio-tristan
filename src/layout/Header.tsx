import {useState} from "react";
import {Braces, Moon} from "lucide-react";

export const Header = () => {

    const [isDark, setIsDark] = useState(() => document.body.classList.contains("darkmode"));

    const toggleTheme = () => {
        const next = !isDark;
        document.body.classList.toggle("darkmode", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    };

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
                    {/*<ReactSVG src={"fr_flag.svg"}/>
                    <ChevronDown strokeWidth={1} />
                    */}
                </div>
                <button onClick={toggleTheme} className={"cursor-pointer"} aria-label={"Changer de thème"}>
                    <Moon width={32} height={32} strokeWidth={1} fill={isDark ? "currentColor" : "none"} />
                </button>
            </div>
        </header>
    )
}