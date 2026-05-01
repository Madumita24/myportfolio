import { useEffect, useRef, useState } from "react";

const ROLES = [
  "a machine learning engineer",
  "an AI researcher",
  "a multi-agent builder",
];

export const TypewriterRole = () => {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const target = ROLES[roleIdx];

    if (!deleting) {
      if (text === target) {
        timerRef.current = setTimeout(() => setDeleting(true), 2400);
        return () => clearTimeout(timerRef.current);
      }
      // Slight randomness makes it feel human
      timerRef.current = setTimeout(
        () => setText(target.slice(0, text.length + 1)),
        62 + Math.random() * 38
      );
      return () => clearTimeout(timerRef.current);
    }

    if (text === "") {
      setRoleIdx((i) => (i + 1) % ROLES.length);
      setDeleting(false);
      return;
    }

    timerRef.current = setTimeout(() => setText(text.slice(0, -1)), 38);
    return () => clearTimeout(timerRef.current);
  }, [text, deleting, roleIdx]);

  return (
    <span className="italic text-plum/80">
      {text}
      <span
        className="inline-block w-[2px] h-[0.78em] bg-plum/55 ml-[3px] align-middle animate-blink"
        aria-hidden="true"
      />
    </span>
  );
};
