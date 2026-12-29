import { useEffect } from "react";
import "./motion.css";

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

const REVEAL =
  ".section h2, .works-note, .job, .skills-main, .skills-groups > div, .work-card, .education-list li, .education-languages, .contact-text, .contact form";

// La página se dibuja después de que el navegador busca el #enlace, así que hay que ir a él al cargar.
export const useInitialAnchor = () => {
  useEffect(() => {
    const go = () =>
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    if (document.readyState === "complete") {
      go();
      return undefined;
    }
    window.addEventListener("load", go);
    return () => window.removeEventListener("load", go);
  }, []);
};

// Oculta solo lo que está debajo de la pantalla y lo muestra cuando se llega a él.
export const useReveal = () => {
  useEffect(() => {
    if (reducedMotion) return undefined;

    const waiting = [...document.querySelectorAll(REVEAL)].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, i) => {
            observer.unobserve(target);
            target.classList.remove("reveal-wait");
            target.animate(
              [
                { opacity: 0, transform: "translateY(28px)" },
                { opacity: 1, transform: "none" },
              ],
              { duration: 650, delay: i * 90, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "backwards" }
            );
          });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    waiting.forEach((el) => {
      el.classList.add("reveal-wait");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      waiting.forEach((el) => el.classList.remove("reveal-wait"));
    };
  }, []);
};
