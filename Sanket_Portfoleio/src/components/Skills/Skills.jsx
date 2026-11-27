import Section from "../Section/Section.jsx";
import { skills } from "../../data/data.js";
import "./Skills.css";

export default function Skills() {
  const icons = ["⚙", "◧", "▤", "◈"];
  return (
    <Section id="skills" label="  SKILLS" title="Technologies I work with">
      <div className="grid-4">
        {skills.map((g, idx) => (
          <div className="card skill reveal" key={g.title}>
            <div className="skill-icon">{icons[idx % icons.length]}</div>
            <h4>{g.title}</h4>
            <div className="chips">
              {g.items.map((i) => (
                <span className="chip" key={i}>
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
