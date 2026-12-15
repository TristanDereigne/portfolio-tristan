import {ArrowDownToLine, Eye} from "lucide-react";
import {contact} from "../data/profile.ts";
import {Modal, modalLinkClassName} from "./Modal.tsx";

type CvModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export const CvModal = ({isOpen, onClose}: CvModalProps) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={"Mon CV"} subtitle={"Une page, au format PDF."}>
            <a href={contact.cv} target="_blank" rel="noopener noreferrer" onClick={onClose} className={modalLinkClassName}>
                <Eye width={20} height={20} strokeWidth={1} className={"shrink-0"} />
                Afficher dans le navigateur
            </a>
            <a href={contact.cv} download onClick={onClose} className={modalLinkClassName}>
                <ArrowDownToLine width={20} height={20} strokeWidth={1} className={"shrink-0"} />
                Télécharger le PDF
            </a>
        </Modal>
    )
}
