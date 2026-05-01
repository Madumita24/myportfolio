import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*—·";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
};

export const ScrambleText = ({ text, className = "", delay = 0, duration = 700 }: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const hasRun = useRef(false);

  useEffect(() => {
    if (!inView || hasRun.current) return;
    hasRun.current = true;
    const el = ref.current;
    if (!el) return;

    let raf: number;
    const startAt = performance.now() + delay * 1000;

    const tick = (now: number) => {
      if (now < startAt) { raf = requestAnimationFrame(tick); return; }
      const elapsed = now - startAt;
      const progress = Math.min(elapsed / duration, 1);
      const revealed = Math.floor(progress * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (text[i] === " " || text[i] === "—") { out += text[i]; continue; }
        out += i < revealed ? text[i] : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
      if (progress < 1) raf = requestAnimationFrame(tick);
      else el.textContent = text;
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, text, delay, duration]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
};
