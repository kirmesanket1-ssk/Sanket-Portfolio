import { useState } from "react";
import { NAV } from "../../data/nav.js";
import { profile } from "../../data/data.js";
import "./Navbar.css";

export default function Navbar({ theme, toggle, active }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <div className="nav">
        <a href="#top" className="brand" aria-label="Home">
          <img src={profile.photo} alt="" />
          <span>Sanket Kirme</span>
        </a>
        <nav className={open ? "links open" : "links"}>
          {NAV.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={toggle} aria-label="Toggle theme" title="Toggle theme">
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
