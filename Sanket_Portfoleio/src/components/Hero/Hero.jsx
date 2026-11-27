import useTyping from "../../hooks/useTyping.js";
import Icon from "../Icon/Icon.jsx";
import Marquee from "../Marquee/Marquee.jsx";
import { profile } from "../../data/data.js";
import "./Hero.css";

export default function Hero() {
  const typed = useTyping(profile.roles);
  return (
    <section id="top" className="hero">
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <div className="container hero-grid">
        <div className="hero-text">
          <span className="badge">
            <i className="dot" /> Open to work · Pune, India
          </span>
          <h1>
            Hi, I'm <span className="grad">{profile.name}</span>
          </h1>
          <h2 className="role">
            <span>{typed}</span>
            <b className="caret" />
          </h2>
          <p className="lead">{profile.tagline}</p>
          <div className="cta">
            <a className="btn primary" href="#projects">
              View my work <Icon name="arrow" />
            </a>
            <a className="btn" href={profile.resume} download>
              <Icon name="download" /> Resume
            </a>
          </div>
          <div className="socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Icon name="instagram" />
            </a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
          </div>
        </div>

        <div className="photo-wrap">
          <div className="photo-glow" />
          <div className="photo-frame">
            <img src={profile.photo} alt={`${profile.name} – ${profile.role}`} />
          </div>
          <div className="float f1">
            <i className="dot" /> Spring Boot
          </div>
          <div className="float f2">
            <i className="dot blue" /> React.js
          </div>
          <div className="float f3">
            <strong>6 mo</strong> Java internship
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
