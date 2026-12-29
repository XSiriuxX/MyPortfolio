import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { AiFillGithub } from "react-icons/ai";
import { profile } from "../../data/content";
import "./fotter.css";

const Fotter = ({ t }) => (
  <footer className="fotter">
    <div className="wrap">
      <p>
        &copy; {new Date().getFullYear()} {profile.name}
      </p>
      <a href={profile.source} target="_blank" rel="noreferrer">
        {t.source}
      </a>
      <a href="#home">{t.top}</a>
      <div className="fotter-icons">
        <a rel="noreferrer" target="_blank" href={profile.linkedin} aria-label="LinkedIn">
          <FaLinkedinIn />
        </a>
        <a rel="noreferrer" target="_blank" href={profile.whatsapp} aria-label="WhatsApp">
          <IoLogoWhatsapp />
        </a>
        <a rel="noreferrer" target="_blank" href={profile.github} aria-label="GitHub">
          <AiFillGithub />
        </a>
      </div>
    </div>
  </footer>
);

export default Fotter;
