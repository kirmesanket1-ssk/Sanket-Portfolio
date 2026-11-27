import { useState, useEffect } from "react";

export default function useTyping(words) {
  const [text, setText] = useState(words[0]);
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const w = words[i % words.length];
    let t;
    if (!del && text === w) t = setTimeout(() => setDel(true), 1600);
    else if (del && text === "") {
      setDel(false);
      setI((n) => n + 1);
    } else
      t = setTimeout(
        () => setText(del ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1)),
        del ? 35 : 75
      );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return text;
}
