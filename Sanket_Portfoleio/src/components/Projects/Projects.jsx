import Section from "../Section/Section.jsx";
import Icon from "../Icon/Icon.jsx";
import { projects } from "../../data/data.js";
import "./Projects.css";

export default function Projects() {
  return (
    <Section id="projects" label=" PROJECTS" title="Things I've built">
      <div className="grid-3">
        {projects.map((p, idx) => (
          <article className="card project reveal" key={p.title}>
            <div className="project-top">
              <span className="num mono">{String(idx + 1).padStart(2, "0")}</span>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer" className="ext" aria-label="Open live site">
                  <Icon name="arrow" />
                </a>
              )}
            </div>
            <p className="small mono">{p.type}</p>
            <h4>{p.title}</h4>
            <ul>
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="chips">
              {p.stack.map((s) => (
                <span className="chip mono" key={s}>
                  {s}
                </span>
              ))}
            </div>
            {p.report && (
              <a className="btn sm" href={p.report} target="_blank" rel="noreferrer">
                Read report (PDF) <Icon name="arrow" />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
