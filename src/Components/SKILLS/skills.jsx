import { SiAngular, SiTypescript, SiReactivex, SiJavascript, SiHtml5, SiCss3 } from "react-icons/si";
import "./skills.css";

const main = [
  { name: "Angular", Icon: SiAngular },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "RxJS", Icon: SiReactivex },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "HTML", Icon: SiHtml5 },
  { name: "CSS", Icon: SiCss3 },
];

const Skills = ({ t }) => (
  <section id="skills" className="section section-green">
    <div className="wrap">
      <h2>{t.title}</h2>
      <div className="skills-grid">
        <div className="skills-main">
          <h3>{t.main}</h3>
          <ul>
            {main.map(({ name, Icon }) => (
              <li key={name}>
                <Icon />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <dl className="skills-groups">
          {t.groups.map((group) => (
            <div key={group.name}>
              <dt>{group.name}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Skills;
