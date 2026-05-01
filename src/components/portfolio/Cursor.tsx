import { useEffect, useRef } from "react";

export const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    // Lerped half-size so centering stays correct as ring grows/shrinks
    let halfSize = 18;
    let raf: number;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
      }
    };

    const tick = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      const targetHalf = hoverRef.current ? 28 : 18;
      halfSize += (targetHalf - halfSize) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx - halfSize}px, ${ry - halfSize}px)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = !!target.closest("a, button, [role='button'], [data-magnetic]");
      if (isInteractive === hoverRef.current) return;
      hoverRef.current = isInteractive;

      const ring = ringRef.current;
      const dot = dotRef.current;
      if (!ring || !dot) return;

      if (isInteractive) {
        ring.style.width = "56px";
        ring.style.height = "56px";
        ring.style.background = "hsl(282 45% 75% / 0.12)";
        ring.style.borderColor = "hsl(274 35% 45% / 0.85)";
        dot.style.opacity = "0";
        dot.style.transform = dot.style.transform; // keep position
      } else {
        ring.style.width = "36px";
        ring.style.height = "36px";
        ring.style.background = "transparent";
        ring.style.borderColor = "hsl(274 35% 45% / 0.5)";
        dot.style.opacity = "1";
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", onOver);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="hidden md:block fixed top-0 left-0 rounded-full border pointer-events-none z-[100] mix-blend-multiply"
        style={{
          width: 36,
          height: 36,
          borderColor: "hsl(274 35% 45% / 0.5)",
          transition: "width 0.22s cubic-bezier(0.22,1,0.36,1), height 0.22s cubic-bezier(0.22,1,0.36,1), background 0.22s, border-color 0.22s",
        }}
      />
      <div
        ref={dotRef}
        className="hidden md:block fixed top-0 left-0 w-2 h-2 rounded-full bg-plum pointer-events-none z-[100]"
        style={{ transition: "opacity 0.18s" }}
      />
    </>
  );
};
