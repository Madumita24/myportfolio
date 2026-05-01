import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const items = [
  {
    role: "Research Aide",
    org: "Arizona State University",
    date: "Jan 2026 — Present",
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
    bullets: [
      "Led hands-on labs in ML/DL using Python (NumPy, Pandas).",
      "Supported coursework on LLMs and transformers, helping students apply concepts in lab assignments.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "YHills · Partnered by E-Cell, IIT Hyderabad",
    date: "Oct 2022 — Nov 2022",
    bullets: [
      "Built and evaluated supervised ML models in Python and SQL — improved predictive accuracy by 20%.",
      "Performed preprocessing, normalization, and feature engineering on structured datasets via Pandas + Docker.",
      "Delivered interactive analytics dashboards in AWS QuickSight to guide business decisions.",
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="relative py-32">
      <div className="absolute inset-0 bg-background/65 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <Reveal className="mb-20 flex items-end justify-between flex-wrap gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">04 — Experience</div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
              A <em className="text-gradient">timeline</em> of curiosity.
            </h2>
          </div>
        </Reveal>

        <RevealStagger className="relative pl-8 md:pl-12 border-l border-dashed border-lavender/60" stagger={0.18}>
          {items.map((item, i) => (
            <RevealItem key={i} className="relative pb-14 last:pb-0">
              <div className="absolute -left-[42px] md:-left-[54px] top-1 w-5 h-5 rounded-full bg-gradient-primary shadow-glow ring-4 ring-background" />
              <div className="text-xs uppercase tracking-widest text-plum mb-2">{item.date}</div>
              <h3 className="font-serif text-3xl">{item.role}</h3>
              <div className="text-muted-foreground italic mb-5">{item.org}</div>
              <ul className="space-y-2.5 text-muted-foreground">
                {item.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed">
                    <span className="text-plum mt-2 shrink-0">—</span>
                    {b}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
};