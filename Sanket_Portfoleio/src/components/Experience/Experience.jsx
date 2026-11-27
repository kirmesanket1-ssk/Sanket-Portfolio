import Section from "../Section/Section.jsx";
import { experience } from "../../data/data.js";
import "./Experience.css";

export default function Experience() {
  return (
    <Section id="experience" label=" EXPERIENCE" title="Where I've worked">
      <div className="timeline">
        {experience.map((e) => (
          <article className="tl-item reveal" key={e.role}>
            <div className="tl-head">
              <div>
                <h4>{e.role}</h4>
                <p className="at">{e.company}</p>
              </div>
              <span className="pill mono">{e.period}</span>
            </div>
            <ul>
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
