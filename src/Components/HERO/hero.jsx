import { lazy, Suspense, useState } from "react";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn, FaWhatsapp, FaCopy, FaCheck, FaDownload } from "react-icons/fa";
import { profile } from "../../data/content";
import Resume from "../../Extras/CV-Giovanni-Cespedes.pdf";
import Foto from "../../Extras/foto-perfil.webp";
import "./hero.css";

const ParticleBackground = lazy(() => import("../PARTICLE/particle"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Hero = ({ t, results }) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div id="home" className="hero">
      {!reducedMotion && (
        <Suspense fallback={null}>
          <ParticleBackground />
        </Suspense>
      )}
      <div className="wrap hero-grid">
        <section className="hero-text">
          <h1>{profile.name}</h1>
          <p className="hero-role">{t.role}</p>
          <p className="hero-lead">{t.lead}</p>
          <p>{t.place}</p>
          <div className="hero-buttons">
            <a className="button button-main" href="#contact">
              {t.contact}
            </a>
            <a className="button" href={Resume} download="CV-Giovanni-Cespedes.pdf">
              {t.resume} <FaDownload />
            </a>
            <button className="button" onClick={copyEmail} aria-live="polite">
              {copied ? t.copied : t.copy} {copied ? <FaCheck /> : <FaCopy />}
            </button>
          </div>
          <div className="hero-icons">
            <a rel="noreferrer" target="_blank" href={profile.github} aria-label="GitHub">
              <AiFillGithub />
            </a>
            <a rel="noreferrer" target="_blank" href={profile.linkedin} aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a rel="noreferrer" target="_blank" href={profile.whatsapp} aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
          </div>
        </section>
        <img className="hero-photo" src={Foto} alt={t.photo} />
      </div>
      <div className="results">
        <ul className="wrap">
          {results.map((r) => (
            <li key={r.value}>
              <strong>{r.value}</strong>
              <span>{r.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Hero;
