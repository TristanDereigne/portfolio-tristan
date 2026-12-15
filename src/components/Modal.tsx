import {useEffect, useRef} from "react";
import type {MouseEvent, ReactNode} from "react";
import {X} from "lucide-react";

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    subtitle: string;
    children: ReactNode;
};

export const modalLinkClassName = "flex items-center gap-3 w-full min-h-12 px-3 sm:px-4 py-2 border-[0.5px] border-secondary/25 rounded-sm text-[13px] sm:text-base [overflow-wrap:anywhere] transition hover:border-secondary";

export const Modal = ({isOpen, onClose, title, subtitle, children}: ModalProps) => {

    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) dialog.showModal();
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    const closeOnBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target === dialogRef.current) onClose();
    };

    return (
        <dialog ref={dialogRef} onClose={onClose} onClick={closeOnBackdropClick} className={"m-auto w-[calc(100%-2rem)] max-w-md p-4 sm:p-6 bg-primary text-secondary border border-secondary/25 rounded-sm backdrop:bg-black/60"}>
            <div className={"flex flex-col gap-6"}>
                <div className={"flex justify-between items-start gap-4"}>
                    <div className={"flex flex-col"}>
                        <h2 className={"text-xl font-bold"}>{title}</h2>
                        <p className={"text-sm text-secondary/75"}>{subtitle}</p>
                    </div>
                    <button onClick={onClose} className={"cursor-pointer"} aria-label={"Fermer"}>
                        <X width={24} height={24} strokeWidth={1} />
                    </button>
                </div>
                <div className={"flex flex-col gap-3"}>
                    {children}
                </div>
            </div>
        </dialog>
    )
}
