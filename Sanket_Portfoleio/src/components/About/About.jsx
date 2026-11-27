import Section from "../Section/Section.jsx";
import { profile, stats } from "../../data/data.js";
import "./About.css";

export default function About() {
  return (
    <Section id="about" label=" ABOUT" title="A bit about me">
      <div className="about-grid">
        <div className="about-text reveal">
          <p>{profile.summary}</p>
          <p>
            I like turning a business problem into a working product: a clean
            database schema, well-structured APIs, and a fast interface people
            enjoy using.
          </p>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat reveal" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
