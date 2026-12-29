import "./education.css";

const Education = ({ t }) => (
  <section id="education" className="section section-green">
    <div className="wrap">
      <h2>{t.title}</h2>
      <ul className="education-list">
        {t.items.map((item) => (
          <li key={item.name}>
            <h3>{item.name}</h3>
            <p>{item.place}</p>
            <p className="education-date">{item.date}</p>
          </li>
        ))}
      </ul>
      <p className="education-languages">{t.languages}</p>
    </div>
  </section>
);

export default Education;
