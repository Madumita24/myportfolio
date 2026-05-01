import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "Madumita";

export const LoadingScreen = ({ onDone }: { onDone: () => void }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    // last letter finishes at ~(7 * 58ms + 550ms) ≈ 956ms — give 500ms of pause, then exit
    const t = setTimeout(() => {
      document.body.style.overflow = "";
      setVisible(false);
    }, 1480);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center select-none"
          style={{ background: "var(--gradient-hero)" }}
          exit={{ y: "-100%", transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex flex-col items-center gap-0" style={{ perspective: "900px" }}>
            {/* Portrait appears first */}
            <motion.div
              className="mb-8 relative"
              initial={{ opacity: 0, scale: 0.82, y: 16 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: { duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
              }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blush via-lavender/60 to-plum/40 blur-xl opacity-60 scale-110 pointer-events-none" />
              <img
                src="/pic1.png"
                alt="Madumita"
                className="relative w-32 h-32 rounded-full object-cover border-2 border-background/60 shadow-elegant"
              />
            </motion.div>

            {/* Letters flip in one by one */}
            <div className="flex" style={{ perspectiveOrigin: "50% 100%" }}>
              {NAME.split("").map((char, i) => (
                <motion.span
                  key={i}
                  className="font-serif text-[clamp(4rem,11vw,8.5rem)] leading-none tracking-tight text-foreground inline-block"
                  style={{ transformStyle: "preserve-3d", transformOrigin: "bottom center" }}
                  initial={{ opacity: 0, y: 28, rotateX: -65, filter: "blur(4px)" }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.55,
                      delay: i * 0.058,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </div>

            {/* Gradient underline draws left → right */}
            <motion.div
              className="w-full h-[2px] rounded-full mt-3"
              style={{
                background: "var(--gradient-primary)",
                transformOrigin: "left center",
              }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: 1,
                opacity: 1,
                transition: {
                  duration: 0.55,
                  delay: NAME.length * 0.058 + 0.15,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
            />

            {/* Tagline fades in after the line */}
            <motion.p
              className="mt-4 text-xs uppercase tracking-[0.3em] text-plum/60 font-sans"
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.5,
                  delay: NAME.length * 0.058 + 0.32,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
            >
              ML Engineer · ASU
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
