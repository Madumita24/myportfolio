import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";

const STEPS = [
  {
    id: "top",
    label: "Welcome",
    desc: "Madumita's interactive ML portfolio. The tour covers every section in about a minute.",
    tip: "Try the sparkle trail — just move your cursor around.",
  },
  {
    id: "about",
    label: "About",
    desc: "Background, education, and what drives the work.",
    tip: "MS in Data Science at ASU · 3.87 GPA · graduating May 2026.",
  },
  {
    id: "skills",
    label: "Toolkit",
    desc: "Proficiency radar chart and full tech stack.",
    tip: "Hover the dots on the radar chart to see skill breakdowns.",
  },
  {
    id: "projects",
    label: "Projects",
    desc: "Four production-grade ML & AI projects.",
    tip: "Hover a card to flip it. Click anywhere for the full case study.",
  },
  {
    id: "experience",
    label: "Experience",
    desc: "Research and engineering roles on an animated timeline.",
    tip: "Watch the vertical line draw itself as the section comes into view.",
  },
  {
    id: "contact",
    label: "Contact",
    desc: "Open to ML Engineer roles starting Summer 2026.",
    tip: "The email button copies the address to clipboard in one click.",
  },
];

const scrollTo = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = id === "top" ? 0 : 88; // clear the sticky nav
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
};

export const GuidedTour = () => {
  const [step, setStep]     = useState<number | null>(null); // null = inactive

  const start = useCallback(() => setStep(0), []);
  const close = useCallback(() => setStep(null), []);

  const go = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, next));
    setStep(clamped);
    scrollTo(STEPS[clamped].id);
  }, []);

  // Custom-event bridge — Nav fires "tour:start"
  useEffect(() => {
    window.addEventListener("tour:start", start);
    return () => window.removeEventListener("tour:start", start);
  }, [start]);

  // Scroll to section when step changes
  useEffect(() => {
    if (step !== null) scrollTo(STEPS[step].id);
  }, [step]);

  // Keyboard navigation
  useEffect(() => {
    if (step === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown")  go(step + 1);
      if (e.key === "ArrowLeft"  || e.key === "ArrowUp")    go(step - 1);
      if (e.key === "Escape")                                close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, go, close]);

  const current = step !== null ? STEPS[step] : null;
  const isLast  = step === STEPS.length - 1;

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          key="tour-card"
          className="fixed bottom-6 left-1/2 z-[160] w-[min(440px,calc(100vw-3rem))] pointer-events-auto"
          style={{ x: "-50%" }}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{    opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        >
          <div className="relative rounded-2xl bg-background/97 backdrop-blur-xl border border-border shadow-elegant overflow-hidden">

            {/* Progress bar */}
            <div className="h-[2px] w-full bg-border/50">
              <motion.div
                className="h-full bg-gradient-to-r from-plum to-lavender"
                animate={{ width: `${((step! + 1) / STEPS.length) * 100}%` }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="p-5">
              {/* Header row */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-plum/60 font-medium">
                  {step! + 1} / {STEPS.length}
                </span>
                <button
                  onClick={close}
                  className="w-6 h-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-border/50 transition-smooth"
                  aria-label="End tour"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Section name + description */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{    opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-xl text-foreground leading-tight mb-1">
                    {current.label}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {current.desc}
                  </p>

                  {/* Tip row */}
                  <div className="flex items-start gap-2 px-3 py-2 rounded-xl bg-blush/20 border border-blush/30">
                    <Lightbulb className="w-3.5 h-3.5 text-plum shrink-0 mt-0.5" />
                    <span className="text-[11px] text-plum/80 leading-snug">{current.tip}</span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Footer: dots + buttons */}
              <div className="flex items-center justify-between mt-4">
                {/* Step dots */}
                <div className="flex items-center gap-1.5">
                  {STEPS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      className="transition-smooth"
                      aria-label={`Go to step ${i + 1}`}
                    >
                      <motion.div
                        animate={{
                          width:   i === step ? 16 : 6,
                          opacity: i === step ? 1 : i < step! ? 0.55 : 0.25,
                        }}
                        transition={{ duration: 0.25 }}
                        className="h-1.5 rounded-full bg-plum"
                      />
                    </button>
                  ))}
                </div>

                {/* Prev / Next */}
                <div className="flex items-center gap-2">
                  {step! > 0 && (
                    <button
                      onClick={() => go(step! - 1)}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-border text-xs text-muted-foreground hover:text-foreground hover:border-plum transition-smooth"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" /> Back
                    </button>
                  )}
                  <button
                    onClick={() => (isLast ? close() : go(step! + 1))}
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-primary text-primary-foreground text-xs font-medium shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-smooth"
                  >
                    {isLast ? "Done" : "Next"}
                    {!isLast && <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
