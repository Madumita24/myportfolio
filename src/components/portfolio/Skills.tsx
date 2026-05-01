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
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">02 — Toolkit</div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] max-w-2xl">
              The <em className="text-gradient">stack</em> behind the systems.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            From notebooks to production — a careful set of tools chosen for reliability, scale, and developer joy.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((g, i) => (
            <div
              key={g.title}
              className="p-7 rounded-3xl bg-background border border-border/60 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <h3 className="font-serif text-2xl mb-5 text-plum">{g.title}</h3>
              <ul className="space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-lavender" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-24 relative">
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