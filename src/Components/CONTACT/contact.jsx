import { useRef, useState } from "react";
import { RiSendPlaneFill } from "react-icons/ri";
import emailjs from "@emailjs/browser";
import { profile } from "../../data/content";
import "./contact.css";

const Contact = ({ t }) => {
  const form = useRef();
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm("default_service", "template_39wlour", form.current, "HbCdo5vgMxB0clZAd");
      form.current.reset();
      setStatus("ok");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="wrap contact-grid">
        <div className="contact-text">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
          <p className="contact-direct">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer">
              WhatsApp {profile.phone}
            </a>
          </p>
        </div>
        <form ref={form} onSubmit={handleSubmit}>
          <label htmlFor="name">{t.name}</label>
          <input type="text" id="name" name="name" autoComplete="name" required />
          <label htmlFor="email">{t.email}</label>
          <input type="email" id="email" name="email" autoComplete="email" required />
          <label htmlFor="message">{t.message}</label>
          <textarea id="message" name="message" rows="5" required />
          <button className="button button-main" type="submit" disabled={status === "sending"}>
            {status === "sending" ? t.sending : t.send} <RiSendPlaneFill />
          </button>
          <p role="status">
            {status === "ok" && t.ok}
            {status === "error" && `${t.error} ${profile.email}`}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
