import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

const chars = "!<>-_\\/[]{}—=+*^?#________";

export default function TextScramble({ text, className = "" }: { text: string; className?: string }) {
  const [display, setDisplay] = useState(text.replace(/./g, "—"));
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = text.length * 3;
    const interval = setInterval(() => {
      const progress = frame / totalFrames;
      const revealed = Math.floor(progress * text.length);
      let result = "";
      for (let i = 0; i < text.length; i++) {
        if (i < revealed) {
          result += text[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      setDisplay(result);
      frame++;
      if (frame > totalFrames) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [inView, text]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
