import {useState} from "react";
import {Braces, Menu, Moon, X} from "lucide-react";

type HeaderProps = {
    onContact: () => void;
};

const navLinks = [
    {label: "Qui suis-je", href: "#quisuisje"},
    {label: "Compétences", href: "#competences"},
    {label: "Expériences", href: "#experiences"},
    {label: "Formation", href: "#formation"},
];

export const Header = ({onContact}: HeaderProps) => {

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

    const openContact = () => {
        closeMenu();
        onContact();
    };

    return (
        <header className={"relative px-4 pt-8 xl:px-16 xl:pt-16 flex w-full justify-between items-center"}>
            <div className={"flex items-center justify-start gap-12"}>
                <div className={"flex items-center gap-2"}>
                    <Braces width={32} height={32} className={"shrink-0"} />
                    <h1 className={"text-[16px] xl:text-[32px] font-bold whitespace-nowrap"}>Tristan Dereigne</h1>
                </div>
                <nav className={`${isMenuOpen ? "flex" : "hidden"} absolute top-full left-0 z-10 w-full flex-col gap-4 px-4 py-4 bg-primary border-b border-secondary/25 text-[16px] xl:static xl:flex xl:flex-row xl:w-auto xl:gap-6 xl:p-0 xl:bg-transparent xl:border-none`}>
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} onClick={closeMenu} className={"transition hover:scale-105"}>{link.label}</a>
                    ))}
                    <button onClick={openContact} className={"cursor-pointer text-left font-bold xl:hidden"}>Me contacter</button>
                </nav>
            </div>
            <div className={"flex items-center justify-end gap-2"}>
                <button onClick={onContact} className={"cursor-pointer hidden xl:flex justify-center items-center h-10 px-4 mr-2 border-[0.5px] border-secondary/25 rounded-sm transition hover:scale-105"}>
                    Me contacter
                </button>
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
