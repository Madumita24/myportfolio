import { useEffect, useRef } from "react";

export const CursorSpotlight = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Start at centre so there's no jump on first mousemove
    let cx = window.innerWidth  / 2;
    let cy = window.innerHeight / 2;
    let tx = cx, ty = cy;
    let raf: number;

    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };

    const tick = () => {
      // Smooth lerp — 0.08 feels weighty but responsive
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;

      if (ref.current) {
        ref.current.style.background =
          `radial-gradient(700px circle at ${cx}px ${cy}px,` +
          ` hsl(282 52% 62% / 0.07), transparent 80%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[40]"
    />
  );
};
