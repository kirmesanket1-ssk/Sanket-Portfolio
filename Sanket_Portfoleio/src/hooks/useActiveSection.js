import { useState, useEffect } from "react";
import { NAV } from "../data/nav.js";

export default function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = NAV.map(([id]) => id);
    const onScroll = () => {
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}
