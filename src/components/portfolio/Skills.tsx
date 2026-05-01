import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ScrambleText } from "./ScrambleText";
import { RadarChart } from "./RadarChart";

const groups = [
  {
    title: "ML & AI",
    items: ["Neural Networks", "NLP", "Transformers", "RAG Pipelines", "Multi-Agent LLMs", "Feature Engineering", "Model Evaluation", "Hyperparameter Tuning"],
  },
  {
    title: "Frameworks",
    items: ["PyTorch", "TensorFlow", "Scikit-learn", "LangChain", "FastAPI", "Next.js"],
  },
  {
    title: "Cloud & MLOps",
    items: ["AWS SageMaker", "Docker", "Airflow", "Cloud ML Pipelines", "API Integration"],
  },
  {
    title: "Data & Languages",
    items: ["Python", "SQL", "R", "Pandas", "ETL Pipelines", "PostgreSQL"],
  },
];

const marquee = [
  "PyTorch", "LangChain", "AWS", "Transformers", "RAG", "Docker", "FastAPI", "TensorFlow", "Multi-Agent LLMs", "SageMaker", "Airflow", "PostgreSQL",
];

export const Skills = () => {
  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-background/60 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex items-end justify-between flex-wrap gap-6 mb-20">
          <Reveal>
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4"><ScrambleText text="02 — Toolkit" /></div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] max-w-2xl">
              The <em className="text-gradient">stack</em> behind the systems.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-muted-foreground max-w-sm">
              From notebooks to production — a careful set of tools chosen for reliability, scale, and developer joy.
            </p>
          </Reveal>
        </div>

        {/* Radar chart + skill groups side by side */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center mb-20">

          {/* Radar chart */}
          <Reveal className="lg:col-span-6 xl:col-span-7" y={40}>
            <div className="relative rounded-3xl bg-background/60 backdrop-blur border border-border/50 shadow-card p-6 lg:p-8">
              <div className="text-xs uppercase tracking-[0.25em] text-plum/70 mb-6 text-center">
                Proficiency overview
              </div>
              <div className="aspect-[500/390] w-full">
                <RadarChart />
              </div>
            </div>
          </Reveal>

          {/* Skill groups — condensed tag style */}
          <RevealStagger className="lg:col-span-6 xl:col-span-5 space-y-7" stagger={0.1}>
            {groups.map((g) => (
              <RevealItem key={g.title} y={30}>
                <div>
                  <h3 className="font-serif text-lg text-plum mb-3">{g.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 text-xs rounded-full bg-background/80 border border-border/60 text-muted-foreground hover:border-lavender hover:text-plum transition-smooth cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex gap-6 whitespace-nowrap pr-6">
            {[...marquee, ...marquee].map((s, i) => (
              <span
                key={i}
                className="font-serif text-5xl md:text-7xl italic text-plum/30 hover:text-plum transition-smooth"
              >
                {s} <span className="text-blush">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
