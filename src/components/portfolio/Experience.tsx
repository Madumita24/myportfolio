import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

const items = [
  {
    role: "Research Aide",
    org: "Arizona State University",
    date: "Jan 2026 — Present",
    tag: "Current",
    bullets: [
      "Designed and deployed a multi-agent LLM system using FastAPI and Next.js with RAG-based retrieval for policy analysts.",
      "Owned the end-to-end pipeline — agent architecture, stakeholder simulation, and memo-generation agents.",
      "Built structured evaluation pipelines measuring alignment, robustness, and consistency of AI outputs.",
      "Engineered optimized LLM workflows under strict API constraints for production-grade reliability.",
    ],
  },
  {
    role: "Teaching Assistant — AI for Civil Engineers",
    org: "Arizona State University",
    date: "Aug 2025 — Dec 2025",
    tag: "ASU",
    bullets: [
      "Led hands-on labs in ML/DL using Python (NumPy, Pandas).",
      "Supported coursework on LLMs and transformers, helping students apply concepts in lab assignments.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "YHills · Partnered by E-Cell, IIT Hyderabad",
    date: "Oct 2022 — Nov 2022",
    tag: "Internship",
    bullets: [
      "Built and evaluated supervised ML models in Python and SQL — improved predictive accuracy by 20%.",
      "Performed preprocessing, normalization, and feature engineering on structured datasets via Pandas + Docker.",
      "Delivered interactive analytics dashboards in AWS QuickSight to guide business decisions.",
    ],
  },
];

const TimelineNode = ({ index, inView }: { index: number; inView: boolean }) => (
  <motion.div
    className="absolute -left-[7px] top-[3px] z-10"
    initial={{ scale: 0, opacity: 0 }}
    animate={inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
    transition={{ duration: 0.45, delay: 0.35 + index * 0.18, ease: [0.22, 1, 0.36, 1] }}
  >
    {/* Outer glow ring */}
    <motion.div
      className="absolute inset-0 rounded-full bg-gradient-primary opacity-30"
      animate={inView ? { scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] } : {}}
      transition={{ duration: 2.5, delay: 0.8 + index * 0.18, repeat: Infinity, repeatDelay: 4 }}
      style={{ width: 14, height: 14 }}
    />
    <div className="w-3.5 h-3.5 rounded-full bg-gradient-primary shadow-glow ring-[3px] ring-background" />
  </motion.div>
);

export const Experience = () => {
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-32">
      <div className="absolute inset-0 bg-background/65 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <Reveal className="mb-20">
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">
            <ScrambleText text="04 — Experience" />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            A <em className="text-gradient">timeline</em> of curiosity.
          </h2>
        </Reveal>

        {/* Timeline container */}
        <div ref={lineRef} className="relative pl-8 md:pl-12">

          {/* Animated vertical line */}
          <div className="absolute left-0 top-2 bottom-0 w-[2px] overflow-hidden rounded-full">
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-plum via-lavender to-lavender/20 rounded-full"
              style={{ transformOrigin: "top" }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: lineInView ? 1 : 0 }}
              transition={{ duration: 2.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Timeline items */}
          {items.map((item, i) => (
            <div key={i} className="relative pb-16 last:pb-0">
              {/* Node marker */}
              <TimelineNode index={i} inView={lineInView} />

              {/* Date + tag row */}
              <motion.div
                className="flex items-center gap-3 mb-3 pl-2"
                initial={{ opacity: 0, x: -20 }}
                animate={lineInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="text-xs uppercase tracking-[0.2em] text-plum font-medium">
                  {item.date}
                </span>
                <span className="px-2 py-0.5 text-[10px] rounded-full bg-blush/30 text-plum border border-blush/40 uppercase tracking-wider">
                  {item.tag}
                </span>
              </motion.div>

              {/* Card */}
              <motion.div
                className="ml-2 p-7 rounded-2xl bg-background/80 backdrop-blur border border-border/60 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
                initial={{ opacity: 0, x: -24, filter: "blur(4px)" }}
                animate={
                  lineInView
                    ? { opacity: 1, x: 0, filter: "blur(0px)" }
                    : { opacity: 0, x: -24, filter: "blur(4px)" }
                }
                transition={{ duration: 0.7, delay: 0.6 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-serif text-2xl md:text-3xl leading-tight mb-1">{item.role}</h3>
                <p className="text-plum text-sm italic mb-5">{item.org}</p>
                <ul className="space-y-3">
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="text-lavender mt-1.5 shrink-0 text-[8px]">◆</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
