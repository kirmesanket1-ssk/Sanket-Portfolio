import { useState } from "react";
import Section from "../Section/Section.jsx";
import Icon from "../Icon/Icon.jsx";
import { profile } from "../../data/data.js";
import "./Contact.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <Section id="contact" label=" CONTECT" title="Let's work together">
      <div className="grid-2">
        <div className="reveal">
          <p className="lead">
            I'm open to Java Full Stack opportunities. Send a message and I'll
            get back to you soon.
          </p>
          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </li>
            <li>
              <span>Location</span>
              {profile.location}
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                sanket-kirme
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                sanketkirme
              </a>
            </li>
            <li>
              <span>Instagram</span>
              <a href={profile.instagram} target="_blank" rel="noreferrer">
                @sanket_kirame
              </a>
            </li>
          </ul>
        </div>
        <form className="card form reveal" onSubmit={onSubmit}>
          <label>
            Name
            <input name="name" required value={form.name} onChange={onChange} placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" required value={form.email} onChange={onChange} placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required value={form.message} onChange={onChange} placeholder="How can I help?" />
          </label>
          <button className="btn primary" type="submit">
            Send message <Icon name="arrow" />
          </button>
        </form>
      </div>
    </Section>
  );
}
