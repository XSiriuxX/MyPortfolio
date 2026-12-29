import { RxExternalLink } from "react-icons/rx";
import { AiOutlineGithub } from "react-icons/ai";
import Gallery from "./gallery";
import "./workcards.css";

const WorkCard = ({ project, labels }) => {
  const { name, img, description, tech, demo, code, design, role, points, caption, screens } = project;
  const links = [
    { href: demo, label: labels.demo, Icon: RxExternalLink },
    { href: design, label: labels.design, Icon: RxExternalLink },
    { href: code, label: labels.code, Icon: AiOutlineGithub },
  ].filter((link) => link.href);

  return (
    <article className={screens ? "work-card work-featured" : "work-card"}>
      {screens ? (
        <Gallery project={project} label={labels.screens} />
      ) : (
        <img src={img} alt="" width="1000" height="520" loading="lazy" />
      )}
      <div>
        <h3>{name}</h3>
        {role && <p className="work-role">{role}</p>}
        <p>{description}</p>
        {points && (
          <ul className="work-points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <ul className="tags">
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {links.length > 0 && (
          <div className="work-links">
            {links.map(({ href, label, Icon }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${name}`}>
                <Icon /> {label}
              </a>
            ))}
          </div>
        )}
        {caption && <p className="work-caption">{caption}</p>}
      </div>
    </article>
  );
};

export default WorkCard;
