import Section from "../Section/Section.jsx";
import { education, certifications } from "../../data/data.js";
import "./Education.css";

export default function Education() {
  return (
    <Section id="education" label=" EDUCATION" title="Education & certifications">
      <div className="grid-2">
        <div className="card reveal">
          <h4>Education</h4>
          {education.map((e) => (
            <div className="edu" key={e.title}>
              <strong>{e.title}</strong>
              <span>{e.school}</span>
              <span className="pill mono">
                {e.period}
                {e.note ? ` · ${e.note}` : ""}
              </span>
            </div>
          ))}
        </div>
        <div className="card reveal">
          <h4>Certifications</h4>
          <ul className="cert">
            {certifications.map((c) => (
              <li key={c}>
                <span className="check">✓</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
