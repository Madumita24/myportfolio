import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";

const SESSION_KEY = "recruiter-cta-dismissed";
const DELAY_MS = 25_000;

export const RecruiterCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;
    const t = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const dismiss = () => {
    setVisible(false);
    sessionStorage.setItem(SESSION_KEY, "1");
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-[150] w-[300px] pointer-events-auto"
          initial={{ opacity: 0, y: 40, scale: 0.94 }}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          exit={{    opacity: 0, y: 24, scale: 0.94 }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
        >
          <div className="relative rounded-2xl bg-background/95 backdrop-blur-xl border border-border shadow-elegant overflow-hidden">
            {/* Top accent line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-plum via-lavender to-blush" />

            <div className="p-5">
              {/* Dismiss */}
              <button
                onClick={dismiss}
                className="absolute top-3.5 right-3.5 w-6 h-6 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-border/50 transition-smooth"
                aria-label="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Icon + heading */}
              <div className="flex items-start gap-3 mb-3 pr-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                  <Sparkles className="w-4 h-4 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-foreground leading-snug">
                    Hiring ML engineers?
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Available Summer 2026 · Open to full-time roles
                  </p>
                </div>
              </div>

              {/* CTA button */}
              <a
                href="#contact"
                onClick={dismiss}
                className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-[12px] font-medium shadow-card hover:shadow-glow hover:-translate-y-0.5 transition-smooth"
              >
                Let's talk
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
