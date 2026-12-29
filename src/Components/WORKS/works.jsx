import WorkCard from "../../Helpers/WorkCards/workcards";
import "./works.css";

const Works = ({ t }) => (
  <section id="works" className="section">
    <div className="wrap">
      <h2>{t.title}</h2>
      <p className="works-note">{t.note}</p>
      <div className="works-grid">
        {t.projects.map((project) => (
          <WorkCard key={project.name} project={project} labels={t} />
        ))}
      </div>
    </div>
  </section>
);

export default Works;
