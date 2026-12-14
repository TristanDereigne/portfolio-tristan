import {useState} from "react";
import {Braces, Menu, Moon, X} from "lucide-react";

export const Header = () => {

    const [isDark, setIsDark] = useState(() => document.body.classList.contains("darkmode"));
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleTheme = () => {
        const next = !isDark;
        document.body.classList.toggle("darkmode", next);
        localStorage.setItem("theme", next ? "dark" : "light");
        setIsDark(next);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className={"relative px-4 pt-8 xl:px-16 xl:pt-16 flex w-full justify-between items-center"}>
            <div className={"flex items-center justify-start gap-12"}>
                <div className={"flex items-center gap-2"}>
                    <Braces width={32} height={32} />
                    <h1 className={"text-[16px] xl:text-[32px] font-bold"}>Tristan Dereigne</h1>
                </div>
                <nav className={`${isMenuOpen ? "flex" : "hidden"} absolute top-full left-0 z-10 w-full flex-col gap-4 px-4 py-4 bg-primary border-b border-secondary/25 text-[16px] xl:static xl:flex xl:flex-row xl:w-auto xl:gap-6 xl:p-0 xl:bg-transparent xl:border-none`}>
                    <a href="#quisuisje" onClick={closeMenu} className={"transition hover:scale-105"}>Qui suis-je</a>
                    <a href="#quisuisje" onClick={closeMenu} className={"transition hover:scale-105"}>Compétences</a>
                    <a href="#experiences" onClick={closeMenu} className={"transition hover:scale-105"}>Expériences</a>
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
                <button onClick={toggleMenu} className={"ml-2 cursor-pointer xl:hidden"} aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={isMenuOpen}>
                    {isMenuOpen ? <X width={32} height={32} strokeWidth={1} /> : <Menu width={32} height={32} strokeWidth={1} />}
                </button>
            </div>
        </header>
    )
}