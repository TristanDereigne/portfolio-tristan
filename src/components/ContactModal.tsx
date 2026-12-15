import {Mail, Phone, Send} from "lucide-react";
import {contact} from "../data/profile.ts";
import {Modal, modalLinkClassName} from "./Modal.tsx";

type ContactModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export const ContactModal = ({isOpen, onClose}: ContactModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={"Me contacter"} subtitle={"Choisissez le canal qui vous convient."}>
            <a href={`mailto:${contact.email}`} className={modalLinkClassName}>
                <Mail width={20} height={20} strokeWidth={1} className={"shrink-0"} />
                {contact.email}
            </a>
            <a href={contact.phoneHref} className={modalLinkClassName}>
                <Phone width={20} height={20} strokeWidth={1} className={"shrink-0"} />
                {contact.phone}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={modalLinkClassName}>
                <Send width={20} height={20} strokeWidth={1} className={"shrink-0"} />
                Envoyer un message sur LinkedIn
            </a>
        </Modal>
    )
}
