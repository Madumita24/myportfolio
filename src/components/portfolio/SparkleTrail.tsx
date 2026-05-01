import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  isStar: boolean;
};

const COLORS = [
  "hsl(282,45%,75%)",
  "hsl(340,65%,85%)",
  "hsl(274,41%,60%)",
  "hsl(340,60%,70%)",
  "hsl(282,60%,80%)",
];

function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 - Math.PI / 4;
    const ir = r * 0.35;
    if (i === 0) ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a));
    else ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a));
    const a2 = a + Math.PI / 4;
    ctx.lineTo(x + ir * Math.cos(a2), y + ir * Math.sin(a2));
  }
  ctx.closePath();
}

export const SparkleTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener("resize", setSize);

    const particles: Particle[] = [];
    let lastSpawn = 0;

    const onMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastSpawn < 35) return;
      lastSpawn = now;
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 1.8,
          vy: -Math.random() * 2.2 - 0.4,
          size: 3 + Math.random() * 5,
          life: 0,
          maxLife: 38 + Math.random() * 22,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isStar: Math.random() > 0.45,
        });
      }
    };

    let raf: number;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.07;
        if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }
        const t = p.life / p.maxLife;
        ctx.globalAlpha = (1 - t) * 0.85;
        ctx.fillStyle = p.color;
        const s = p.size * (1 - t * 0.55);
        if (p.isStar) {
          drawStar(ctx, p.x, p.y, s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, s * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", setSize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[98]"
      style={{ width: "100vw", height: "100vh" }}
    />
  );
};
