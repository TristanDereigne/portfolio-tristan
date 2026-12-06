import './App.css'

import {WhoIam} from "./components/WhoIam.tsx";
import {Experiences} from "./components/Experiences.tsx";
import {Landing} from "./components/Landing.tsx";
import {Header} from "./layout/Header.tsx";
import {Footer} from "./layout/Footer.tsx";

function App() {

  return (
    <div className={"flex flex-col w-screen bg-[#F3F3F3] min-h-screen gap-24"}>
      <Header />
      <Landing />
      <WhoIam />
      <Experiences />
      <Footer />
    </div>
  )
}

export default App
