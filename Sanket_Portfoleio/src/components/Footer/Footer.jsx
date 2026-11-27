import { profile } from "../../data/data.js";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        © {new Date().getFullYear()} {profile.name} · Designed &amp; built with React.js
      </div>
    </footer>
  );
}
