import { ArrowDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { MagneticButton } from "./MagneticButton";
import { TypewriterRole } from "./TypewriterRole";

const getTempeTime = () =>
  new Date().toLocaleTimeString("en-US", {
    timeZone: "America/Phoenix",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

const CountUp = ({
  to,
  decimals = 0,
  suffix = "",
  delay = 0,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const timeout = setTimeout(() => {
      const controls = animate(0, to, {
        duration: 1.6,
        delay: 0,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (v) => {
          if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix;
        },
      });
      return () => controls.stop();
    }, delay);
    return () => clearTimeout(timeout);
  }, [inView, to, decimals, suffix, delay]);

  return <span ref={ref}>0{suffix}</span>;
};

export const Hero = () => {
  const portraitRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(getTempeTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getTempeTime()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const handle = (e: MouseEvent) => {
      const el = portraitRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      el.style.transform = `perspective(1200px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    };
    window.addEventListener("mousemove", handle);
    return () => window.removeEventListener("mousemove", handle);
  }, []);

  return (
    <section id="top" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-hero/30">
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-blush/40 blur-3xl animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-primary-glow/20 blur-3xl animate-pulse-glow pointer-events-none" style={{ animationDelay: "4s" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-background/60 backdrop-blur border border-border/50 text-xs text-plum mb-8">
            <span className="flex items-center gap-1.5 uppercase tracking-[0.2em]">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-emerald-400" />
              </span>
              Open to work
            </span>
            <span className="text-border/60">·</span>
            <span className="uppercase tracking-[0.2em]">Available Summer 2026</span>
            <span className="text-border/60">·</span>
            <span className="font-mono text-muted-foreground tabular-nums">{time} MST</span>
          </div>
          <h1 className="font-serif text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-tight text-foreground">
            Hi, I'm <em className="text-gradient not-italic">Madumita</em>
            <br />
            <TypewriterRole />
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            I design, train, and deploy production-grade ML systems — from{" "}
            <span className="text-plum font-medium">retrieval-augmented LLMs</span> and{" "}
            <span className="text-plum font-medium">multi-agent architectures</span> to cloud-native pipelines on AWS.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition-smooth hover:-translate-y-0.5"
              >
                Explore my work
                <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-plum/30 text-plum font-medium hover:bg-plum/5 transition-smooth"
              >
                Let's talk
              </a>
            </MagneticButton>
          </div>

          <div className="mt-14 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-serif text-3xl text-plum">
                <CountUp to={3.87} decimals={2} delay={400} />
              </div>
              <div>MS GPA · ASU</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-serif text-3xl text-plum">
                <CountUp to={2} suffix="×" delay={600} />
              </div>
              <div>AWS Certified</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-serif text-3xl text-plum">★</div>
              <div>MS Thesis Award '26</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div
            ref={portraitRef}
            className="relative transition-transform duration-200 ease-out will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute inset-0 bg-gradient-blush rounded-[3rem] blur-2xl opacity-60 animate-pulse-glow" />
            <div className="relative rounded-[3rem] overflow-hidden border border-background/60 shadow-elegant animate-float">
              <img
                src="/pic2.png"
                alt="Portrait of Madumita Karthikeyan"
                width={1024}
                height={1024}
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -left-6 top-10 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow" style={{ transform: "translateZ(40px)" }}>
              <span className="text-plum">⚡</span> PyTorch · LangChain
            </div>
            <div className="absolute -right-4 bottom-20 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow" style={{ animationDelay: "1.5s", transform: "translateZ(60px)" }}>
              <span className="text-plum">☁</span> AWS · Docker
            </div>
            <div className="absolute -bottom-4 left-10 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow" style={{ animationDelay: "3s", transform: "translateZ(50px)" }}>
              <span className="text-plum">✦</span> RAG · Multi-Agent LLMs
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-plum/60 text-xs uppercase tracking-[0.3em] animate-pulse-glow">
        Scroll
        <ArrowDown className="w-4 h-4 animate-float" />
      </div>
    </section>
  );
};
