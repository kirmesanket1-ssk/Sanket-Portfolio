import { MARQUEE } from "../../data/marquee.js";
import "./Marquee.css";

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...MARQUEE, ...MARQUEE].map((m, i) => (
          <span key={i}>{m}</span>
        ))}
      </div>
    </div>
  );
}
