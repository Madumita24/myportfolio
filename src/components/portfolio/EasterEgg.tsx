import { useEffect, useState, useRef, useCallback } from "react";

const KONAMI = [
  "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
  "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
  "b", "a",
];

const BURST_COLORS = [
  "hsl(282,45%,75%)",
  "hsl(340,65%,85%)",
  "hsl(274,41%,56%)",
  "hsl(340,60%,70%)",
  "hsl(50,90%,70%)",
  "hsl(282,60%,82%)",
];

type Particle = {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  life: number;
  maxLife: number;
};

export const EasterEgg = () => {
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef<string[]>([]);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout>>();
  const rafRef = useRef<number>();

  const runBurst = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const particles: Particle[] = [];

    for (let i = 0; i < 150; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 10;
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        r: 2.5 + Math.random() * 5.5,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        life: 0,
        maxLife: 55 + Math.random() * 45,
      });
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const p of particles) {
        p.life++;
        if (p.life >= p.maxLife) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.13;
        p.vx *= 0.99;
        const t = p.life / p.maxLife;
        ctx.globalAlpha = (1 - t) * 0.92;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const trigger = useCallback(() => {
    setVisible(true);
    runBurst();
    clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => setVisible(false), 4200);
  }, [runBurst]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Don't fire when typing in inputs
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;

      keysRef.current = [...keysRef.current, e.key].slice(-10);

      // "ml" typed
      if (keysRef.current.slice(-2).join("").toLowerCase() === "ml") {
        trigger();
        keysRef.current = [];
        return;
      }

      // Konami code
      if (
        keysRef.current.length === 10 &&
        KONAMI.every((k, i) => k === keysRef.current[i])
      ) {
        trigger();
        keysRef.current = [];
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      clearTimeout(hideTimerRef.current);
    };
  }, [trigger]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[152]"
      />
      <div
        className={`fixed inset-0 z-[151] flex items-center justify-center pointer-events-none transition-all duration-500 ${
          visible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`text-center px-10 py-8 rounded-3xl bg-background/90 backdrop-blur-xl border border-lavender/60 shadow-glow transition-all duration-500 ${
            visible ? "scale-100 translate-y-0" : "scale-90 translate-y-5"
          }`}
          style={{ maxWidth: 420 }}
        >
          <div className="text-5xl mb-4">✨</div>
          <div className="font-serif text-2xl text-plum mb-3">
            You found the easter egg!
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Curious enough to type{" "}
            <span className="text-plum font-medium font-mono">ml</span> or crack
            the Konami code?
            <br />
            That's exactly the kind of engineer I am too.
          </p>
          <div className="mt-5 text-xs text-plum/50 uppercase tracking-[0.2em]">
            — Madumita Karthikeyan
          </div>
        </div>
      </div>
    </>
  );
};
