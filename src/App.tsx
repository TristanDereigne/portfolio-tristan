import './App.css'

import {useState} from "react";
import {WhoIam} from "./components/WhoIam.tsx";
import {Experiences} from "./components/Experiences.tsx";
import {Education} from "./components/Education.tsx";
import {Landing} from "./components/Landing.tsx";
import {ContactModal} from "./components/ContactModal.tsx";
import {CvModal} from "./components/CvModal.tsx";
import {CursorPixels} from "./components/CursorPixels.tsx";
import {Header} from "./layout/Header.tsx";
import {Footer} from "./layout/Footer.tsx";

type OpenModal = "contact" | "cv" | null;

function App() {

    const [openModal, setOpenModal] = useState<OpenModal>(null);

    const openContact = () => {
        setOpenModal("contact");
    };

    const openCv = () => {
        setOpenModal("cv");
    };

    const closeModal = () => {
        setOpenModal(null);
    };

    return (
        <div className={"app-background flex flex-col min-h-screen gap-16 xl:gap-24"}>
            <Header onContact={openContact} />
            <main className={"flex flex-col gap-16 xl:gap-24"}>
                <Landing onContact={openContact} onCv={openCv} />
                <WhoIam />
                <Experiences />
                <Education />
            </main>
            <Footer />
            <ContactModal isOpen={openModal === "contact"} onClose={closeModal} />
            <CvModal isOpen={openModal === "cv"} onClose={closeModal} />
            <CursorPixels />
        </div>
    )
}

export default App
