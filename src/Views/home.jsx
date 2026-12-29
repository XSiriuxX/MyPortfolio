import { Analytics } from "@vercel/analytics/react";
import NavBar from "../Components/NAVBAR/navBar";
import Hero from "../Components/HERO/hero";
import Experience from "../Components/EXPERIENCE/experience";
import Skills from "../Components/SKILLS/skills";
import Works from "../Components/WORKS/works";
import Education from "../Components/EDUCATION/education";
import Contact from "../Components/CONTACT/contact";
import Fotter from "../Components/FOTTER/fotter";
import CursorLight from "../Helpers/cursorLight";
import { useInitialAnchor, useReveal } from "../Helpers/motion";

const Home = ({ t, lang, onToggleLang }) => {
  useReveal();
  useInitialAnchor();

  return (
    <>
      <NavBar t={t.nav} lang={lang} onToggleLang={onToggleLang} />
      <main>
        <Hero t={t.hero} results={t.results} />
        <Experience t={t.experience} />
        <Skills t={t.skills} />
        <Works t={t.works} />
        <Education t={t.education} />
        <Contact t={t.contact} />
      </main>
      <Fotter t={t.footer} />
      <Analytics />
      <CursorLight />
    </>
  );
};

export default Home;
