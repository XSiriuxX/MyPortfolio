import { useEffect, useState } from "react";
import Home from "./Views/home";
import { content } from "./data/content";

const initialLang = () => {
  try {
    const saved = localStorage.getItem("lang");
    if (content[saved]) return saved;
  } catch {
    // Sin almacenamiento disponible: se usa el idioma del navegador.
  }
  return navigator.language.startsWith("es") ? "es" : "en";
};

function App() {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content[lang].title;
  }, [lang]);

  const toggleLang = () => {
    const next = lang === "es" ? "en" : "es";
    setLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // La elección dura solo esta visita.
    }
  };

  return <Home t={content[lang]} lang={lang} onToggleLang={toggleLang} />;
}

export default App;
