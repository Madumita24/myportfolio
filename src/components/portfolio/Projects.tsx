import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ScrambleText } from "./ScrambleText";
import { ProjectDrawer, type ProjectFull } from "./ProjectDrawer";

/* ── Supplementary back-face data (not stored in ProjectFull) ─────────── */
const back = [
  {
    role: "ML Researcher",
    metrics: [
      "MS Thesis Outstanding Award '26",
      "14-day forecast horizons evaluated",
      "15+ reservoir variables modeled",
    ],
  },
  {
    role: "ML Systems Engineer",
    metrics: [
      "3 specialized agents orchestrated",
      "Deployed to AWS SageMaker in production",
      "End-to-end evaluation harness built",
    ],
  },
  {
    role: "Backend ML Engineer",
    metrics: [
      "200+ edge-case prompts tested",
      "Multi-turn natural-language query support",
      "SQL injection safeguards enforced",
    ],
  },
  {
    role: "Lead Developer · Hackathon",
    metrics: [
      "🏆 Most Creative Design — ASU 2025",
      "Built end-to-end in 36 hours",
      "Real-time Firebase sentiment pipeline",
    ],
  },
];

/* ── Projects data ────────────────────────────────────────────────────── */
const projects: ProjectFull[] = [
  {
    n: "01",
    year: "2025 — Present",
    title: "Latent Topological Forecasting",
    subtitle: "MS Thesis · Reservoir Systems",
    desc: "BiLSTM multivariate time-series pipeline integrating Zigzag Persistence (Dionysus) to extract latent topological features from recurrent state trajectories on the MSEA-Res dataset.",
    longDesc:
      "My MS thesis investigates whether topological features extracted from BiLSTM hidden-state trajectories improve multivariate forecasting for hydrological reservoir systems. Recurrent states trace continuous paths in latent space — Zigzag Persistence (via Dionysus) captures the evolving topological structure of those paths as a sequence of persistence diagrams, which are then featurized and concatenated into the main forecast pipeline. Evaluated on the MSEA-Res reservoir dataset across forecast horizons of 1–14 days.",
    highlights: [
      "Designed a BiLSTM encoder capturing multivariate temporal dependencies across 15+ reservoir variables",
      "Applied Zigzag Persistence (Dionysus) to extract Betti-number features from recurrent state trajectories",
      "Built a full feature-engineering pipeline: sliding windows, normalization, topological descriptor concatenation",
      "Ablation study comparing vanilla LSTM, BiLSTM, and TDA-augmented BiLSTM on 1–14 day forecast horizons",
      "Received the MS Thesis Outstanding Student Award 2026",
    ],
    tags: ["TensorFlow", "BiLSTM", "Zigzag Persistence", "Dionysus", "Time Series", "Topology"],
    links: [{ label: "Thesis Paper", href: "#", icon: "external" }],
  },
  {
    n: "02",
    year: "2025",
    title: "GenAI Policy Alignment System",
    subtitle: "Phoenix Climate Action Plan",
    desc: "Multi-agent LLM system on AWS SageMaker with RAG for policy alignment. Structured JSON validation, LangChain orchestration, and containerized services with end-to-end evaluation pipelines.",
    longDesc:
      "A production multi-agent LLM system for the Phoenix Climate Action Plan alignment project at ASU. Three specialized agents — a stakeholder simulator, a policy gap analyst, and a synthesis writer — work in a LangChain-orchestrated pipeline backed by RAG over a curated corpus of Phoenix policy documents. Deployed on AWS SageMaker with containerized FastAPI services, structured JSON output validation, and automated evaluation pipelines measuring alignment, robustness, and output consistency.",
    highlights: [
      "Architected a three-agent pipeline: stakeholder, gap-analysis, and synthesis agents with defined tool interfaces",
      "Built a RAG retrieval layer over Phoenix policy corpus using chunking, embedding, and similarity search",
      "Enforced structured JSON output schemas with Pydantic validation at every agent boundary",
      "Containerized deployment on AWS SageMaker with Docker Compose for reproducible environments",
      "Designed evaluation harness measuring factual alignment, response robustness, and cross-run consistency",
    ],
    tags: ["LangChain", "AWS SageMaker", "RAG", "Docker", "FastAPI", "Pydantic", "OpenAI"],
    links: [{ label: "GitHub", href: "#", icon: "github" }],
  },
  {
    n: "03",
    year: "2025",
    title: "Natural Language SQL Agent",
    subtitle: "Database Insights",
    desc: "Dynamic PostgreSQL query generation from natural language, with validation safeguards against malformed or unsafe execution and a modular API for analytics dashboards.",
    longDesc:
      "An agent that converts plain-English questions into safe, validated PostgreSQL queries — no SQL knowledge required from the analyst. The pipeline maps intent to schema, generates a candidate query, validates it against safety rules, and executes it in a sandboxed read-only connection. Exposes a clean FastAPI analytics API consumed by downstream dashboards, with conversation memory for multi-turn querying.",
    highlights: [
      "LLM-driven SQL generation with schema-aware prompting (table/column context injection)",
      "Multi-layer safety guardrails: SQL injection detection, query complexity limits, read-only enforcement",
      "FastAPI modular backend with endpoint-level caching for repeated analytics requests",
      "Conversation memory enabling multi-turn NL queries (\"now filter by last quarter\")",
      "Tested against 200+ edge-case prompts including adversarial injection attempts",
    ],
    tags: ["LLM Agents", "PostgreSQL", "FastAPI", "Python", "OpenAI", "Pydantic"],
    links: [{ label: "GitHub", href: "#", icon: "github" }],
  },
  {
    n: "04",
    year: "2025",
    title: "FeelIn — Emotion-Aware Analytics",
    subtitle: "🏆 Most Creative Design · ASU Hackathon",
    desc: "Real-time sentiment analysis dashboard combining Firebase, Google Sheets, and OpenAI for mental-health analytics. Awarded for innovative use of GenAI.",
    longDesc:
      "A real-time mental-health sentiment analytics platform built in 36 hours at the ASU Hackathon 2025. Users submit short daily check-ins; the platform uses OpenAI to score sentiment along valence, arousal, and dominance dimensions. Firebase handles real-time aggregation for the live dashboard; Google Sheets acts as a lightweight data warehouse for weekly trend analysis. Awarded Most Creative Design for the novel fusion of GenAI with mental-health UX — judges noted the empathetic, non-clinical framing.",
    highlights: [
      "Real-time pipeline: Firebase write → Cloud Function → OpenAI scoring → Firestore dashboard update",
      "Emotion dimension modeling: valence, arousal, and dominance with trend visualization over time",
      "Mental-health-first UX: soft language, no alarming alerts, fully anonymous check-in flow",
      "Google Sheets integration for non-technical stakeholder reporting and weekly summaries",
      "Presented to 8 judges across Design, Engineering, and Impact tracks — won Most Creative Design",
    ],
    tags: ["Firebase", "OpenAI", "React", "Cloud Functions", "Sentiment AI", "Google Sheets"],
    links: [
      { label: "GitHub",   href: "#", icon: "github"   },
      { label: "Devpost",  href: "#", icon: "external" },
    ],
  },
];

/* ── Flip card ────────────────────────────────────────────────────────── */
const FACE = "rounded-3xl bg-background/85 backdrop-blur border border-border/60 shadow-card p-8 md:p-10";

const FlipCard = ({
  p,
  b,
  onOpen,
}: {
  p: ProjectFull;
  b: typeof back[number];
  onOpen: () => void;
}) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      style={{ perspective: "1400px" }}
      className="cursor-pointer"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={onOpen}
    >
      {/* Rotating shell — grid trick keeps height in sync */}
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d", display: "grid" }}
      >
        {/* ── FRONT ─────────────────────────────────────────────────── */}
        <article
          className={`${FACE} group grid md:grid-cols-12 gap-6 hover:border-lavender hover:shadow-elegant transition-smooth`}
          style={{ gridArea: "1/1", backfaceVisibility: "hidden" }}
        >
          <div className="md:col-span-2">
            <div className="font-serif text-5xl text-plum/40 group-hover:text-plum transition-smooth">
              {p.n}
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">
              {p.year}
            </div>
          </div>
          <div className="md:col-span-7">
            <h3 className="font-serif text-3xl md:text-4xl leading-tight">{p.title}</h3>
            <div className="text-plum text-sm mt-1 mb-4">{p.subtitle}</div>
            <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
          </div>
          <div className="md:col-span-3 flex md:flex-col md:items-end gap-2 flex-wrap">
            {p.tags.slice(0, 4).map((t) => (
              <span key={t} className="px-3 py-1 text-xs rounded-full bg-blush/30 text-plum border border-blush/40">
                {t}
              </span>
            ))}
            <div className="hidden md:flex items-center gap-1.5 text-plum/40 group-hover:text-plum transition-smooth mt-auto">
              <span className="text-xs uppercase tracking-[0.12em] opacity-0 group-hover:opacity-100 transition-smooth">
                Details
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-12 transition-smooth" />
            </div>
          </div>
        </article>

        {/* ── BACK ──────────────────────────────────────────────────── */}
        <div
          className={`${FACE} grid md:grid-cols-12 gap-6 border-lavender/60 shadow-elegant`}
          style={{
            gridArea: "1/1",
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Left — project number + role */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <div className="font-serif text-5xl text-plum/40">{p.n}</div>
              <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{p.year}</div>
            </div>
            <div className="hidden md:block">
              <div className="text-[10px] uppercase tracking-[0.2em] text-plum/60 mb-1">Role</div>
              <div className="text-sm font-medium text-foreground leading-snug">{b.role}</div>
            </div>
          </div>

          {/* Centre — impact metrics */}
          <div className="md:col-span-6 flex flex-col justify-center">
            <div className="text-[10px] uppercase tracking-[0.2em] text-plum/60 mb-4">Impact</div>
            <ul className="space-y-3">
              {b.metrics.map((m) => (
                <li key={m} className="flex items-start gap-3 text-sm text-foreground leading-snug">
                  <span className="text-lavender mt-[3px] shrink-0 text-[8px]">◆</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>

          {/* Right — full tag set + open hint */}
          <div className="md:col-span-4 flex flex-col justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-plum/60 mb-3">Stack</div>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 text-[10px] rounded-full bg-lavender/15 text-plum border border-lavender/30">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-plum text-xs uppercase tracking-[0.12em]">
              Full case study <ArrowUpRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

/* ── Section ──────────────────────────────────────────────────────────── */
export const Projects = () => {
  const [selected, setSelected] = useState<ProjectFull | null>(null);

  return (
    <section id="projects" className="relative py-32">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="mb-20 max-w-3xl">
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">
            <ScrambleText text="03 — Selected Work" />
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[1.02]">
            Projects that <em className="text-gradient">ship</em>, learn,<br /> and{" "}
            <em className="text-gradient">improve</em>.
          </h2>
        </Reveal>

        <RevealStagger className="space-y-6" stagger={0.15}>
          {projects.map((p, i) => (
            <RevealItem key={p.n} y={60}>
              <FlipCard p={p} b={back[i]} onOpen={() => setSelected(p)} />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>

      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
