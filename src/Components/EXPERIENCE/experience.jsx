import "./experience.css";

const Experience = ({ t }) => (
  <section id="experience" className="section">
    <div className="wrap">
      <h2>{t.title}</h2>
      {t.jobs.map((job) => (
        <article key={job.company} className="job">
          <div>
            <h3>{job.company}</h3>
            <p className="job-date">{job.date}</p>
          </div>
          <div>
            <h4>{job.role}</h4>
            <ul className="job-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            {job.tech && (
              <ul className="tags">
                {job.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
