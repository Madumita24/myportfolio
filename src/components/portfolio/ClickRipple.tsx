import { useEffect, useRef } from "react";

const PALETTE = [
  "hsl(282,45%,75%)",
  "hsl(340,65%,85%)",
  "hsl(274,41%,56%)",
];

type Ripple = {
  x: number;
  y: number;
  maxR: number;
  color: string;
  born: number;
  delayMs: number;
  r: number;
  alpha: number;
};

export const ClickRipple = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const ripples: Ripple[] = [];

    const onClick = (e: MouseEvent) => {
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const now = performance.now();
      for (let i = 0; i < 3; i++) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          maxR: 70 + i * 45,
          color,
          born: now,
          delayMs: i * 90,
          r: 0,
          alpha: 0.38 - i * 0.09,
        });
      }
    };

    let raf: number;
    const tick = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        if (now - rp.born < rp.delayMs) continue;
        rp.r += (rp.maxR - rp.r) * 0.09;
        rp.alpha *= 0.93;
        if (rp.alpha < 0.005) { ripples.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color;
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = rp.alpha;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("click", onClick);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[97]" />;
};
