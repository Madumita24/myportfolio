import { ArrowUpRight } from "lucide-react";
import { TiltCard } from "./TiltCard";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";

const projects = [
  {
    n: "01",
    year: "2025 — Present",
    title: "Latent Topological Forecasting",
    subtitle: "MS Thesis · Reservoir Systems",
    desc: "BiLSTM multivariate time-series pipeline integrating Zigzag Persistence (Dionysus) to extract latent topological features from recurrent state trajectories on the MSEA-Res dataset.",
    tags: ["TensorFlow", "BiLSTM", "Topology", "Time Series"],
  },
  {
    n: "02",
    year: "2025",
    title: "GenAI Policy Alignment System",
    subtitle: "Phoenix Climate Action Plan",
    desc: "Multi-agent LLM system on AWS SageMaker with RAG for policy alignment. Structured JSON validation, LangChain orchestration, and containerized services with end-to-end evaluation pipelines.",
    tags: ["LangChain", "AWS", "RAG", "Docker"],
  },
  {
    n: "03",
    year: "2025",
    title: "Natural Language SQL Agent",
    subtitle: "Database Insights",
    desc: "Dynamic PostgreSQL query generation from natural language, with validation safeguards against malformed or unsafe execution and a modular API for analytics dashboards.",
    tags: ["LLM Agents", "PostgreSQL", "FastAPI"],
  },
  {
    n: "04",
    year: "2025",
    title: "FeelIn — Emotion-Aware Analytics",
    subtitle: "🏆 Most Creative Design · ASU Hackathon",
    desc: "Real-time sentiment analysis dashboard combining Firebase, Google Sheets, and OpenAI for mental-health analytics. Awarded for innovative use of GenAI.",
    tags: ["Firebase", "OpenAI", "Sentiment AI"],
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="relative py-32">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="mb-20 max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">03 — Selected Work</div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.02]">
            Projects that <em className="text-gradient">ship</em>, learn,<br /> and <em className="text-gradient">improve</em>.
          </h2>
        </Reveal>

        <RevealStagger className="space-y-6" stagger={0.15}>
          {projects.map((p) => (
            <RevealItem key={p.n} y={60}>
            <TiltCard className="rounded-3xl">
            <article className="group relative grid md:grid-cols-12 gap-6 p-8 md:p-10 rounded-3xl bg-background/85 backdrop-blur border border-border/60 hover:border-lavender shadow-card hover:shadow-elegant transition-smooth">
              <div className="md:col-span-2">
                <div className="font-serif text-5xl text-plum/40 group-hover:text-plum transition-smooth">
                  {p.n}
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{p.year}</div>
              </div>
              <div className="md:col-span-7">
                <h3 className="font-serif text-3xl md:text-4xl leading-tight">{p.title}</h3>
                <div className="text-plum text-sm mt-1 mb-4">{p.subtitle}</div>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
              <div className="md:col-span-3 flex md:flex-col md:items-end gap-2 flex-wrap">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs rounded-full bg-blush/30 text-plum border border-blush/40"
                  >
                    {t}
                  </span>
                ))}
                <ArrowUpRight className="hidden md:block w-6 h-6 text-plum/40 group-hover:text-plum group-hover:rotate-12 transition-smooth mt-auto" />
              </div>
            </article>
            </TiltCard>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
};