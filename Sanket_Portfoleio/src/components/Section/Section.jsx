import "./Section.css";

export default function Section({ id, label, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="label mono">{label}</span>
          <h3>{title}</h3>
        </div>
        {children}
      </div>
    </section>
  );
}
