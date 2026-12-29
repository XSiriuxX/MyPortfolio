import { useState } from "react";
import { HiMenu } from "react-icons/hi";
import { RxCross2 } from "react-icons/rx";
import { BiCodeAlt } from "react-icons/bi";
import "./navBar.css";

const sections = ["experience", "skills", "works", "contact"];

const NavBar = ({ t, lang, onToggleLang }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="wrap nav">
        <a href="#home" className="logo" aria-label={t.home}>
          <BiCodeAlt />
        </a>
        <ul id="nav-links" className={open ? "nav-links open" : "nav-links"}>
          {sections.map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {t[id]}
              </a>
            </li>
          ))}
        </ul>
        <button className="lang" onClick={onToggleLang} aria-label={t.language}>
          {lang === "es" ? "EN" : "ES"}
        </button>
        <button
          className="hamburger"
          onClick={() => setOpen(!open)}
          aria-label={t.menu}
          aria-expanded={open}
          aria-controls="nav-links"
        >
          {open ? <RxCross2 /> : <HiMenu />}
        </button>
      </nav>
    </header>
  );
};

export default NavBar;
