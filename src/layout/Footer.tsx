import {contact} from "../data/profile.ts";

export const Footer = () => {
    return (
        <footer className={"px-4 pb-4 xl:px-16 flex flex-col xl:flex-row gap-2 xl:justify-between items-center"}>
            <a href={`mailto:${contact.email}`} className={"[overflow-wrap:anywhere]"}>{contact.email}</a>
            <p>@2026</p>
            <a href={contact.phoneHref}>{contact.phone}</a>
        </footer>
    )
}
