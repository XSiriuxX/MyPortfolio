import { useState } from "react";

const Gallery = ({ project, label }) => {
  const [active, setActive] = useState(0);
  const { screens, name } = project;
  const screen = screens[active];

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (active + step + screens.length) % screens.length;
    setActive(next);
    e.currentTarget.children[next].focus();
  };

  return (
    <div className="gallery">
      <div className="gallery-tabs" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {screens.map((item, i) => (
          <button
            key={item.tab}
            id={`gallery-tab-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="gallery-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div id="gallery-panel" role="tabpanel" aria-labelledby={`gallery-tab-${active}`}>
        <a href={screen.img} target="_blank" rel="noreferrer">
          <img src={screen.img} alt={`${name}, ${screen.tab}`} width="1600" height="935" loading="lazy" />
        </a>
        <p>{screen.text}</p>
      </div>
    </div>
  );
};

export default Gallery;
