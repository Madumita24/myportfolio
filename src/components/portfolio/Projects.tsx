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
    role: "AI Systems Engineer · ASU SURE",
    metrics: [
      "6-agent pipeline across MVP & Full modes",
      "7 user-weighted policy criteria evaluated",
      "Multi-stakeholder synthesis → readiness verdict",
    ],
  },
  {
    role: "Full-Stack Engineer",
    metrics: [
      "26 production-ready endpoints in 3 days",
      "~200–300ms semantic search retrieval",
      "8 controllers across NX monorepo",
    ],
  },
  {
    role: "Systems Engineer",
    metrics: [
      "90 assets & 175 sensors monitored",
      "Sub-200ms alert detection per reading",
      "RAG-powered AI operator with GPT-4o",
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
    links: [{ label: "GitHub", href: "https://github.com/Madumita24/TopoForecast", icon: "github" }],
  },
  {
    n: "02",
    year: "2025",
    title: "Phoenix CAP Policy Analysis App",
    subtitle: "ASU SURE Research Program · Multi-Agent GenAI",
    desc: "Multi-agent web app for the ASU SURE program evaluating climate policy ideas against Phoenix's 2021 Climate Action Plan across 7 weighted criteria — producing formal policy memos, phased roadmaps, and multi-stakeholder verdicts via Claude AI.",
    longDesc:
      "Built for the ASU Sustainable Urban Resilience for the Future (SURE) research program, this app lets policymakers, researchers, and community members submit climate policy ideas and receive a rigorous, evidence-based evaluation against the City of Phoenix 2021 Climate Action Plan. A sequential pipeline of specialized Claude (claude-sonnet-4-5) agents scores each idea across seven user-weighted criteria — effectiveness, efficiency, equity, liberty, political feasibility, social acceptability, and administrative feasibility — then produces a formal policy memorandum with CAP citations, a phased implementation roadmap, and (in full mode) multi-stakeholder evaluator perspectives synthesized into a final readiness verdict. The React + Vite frontend communicates with a FastAPI backend that orchestrates two execution modes: MVP mode runs Assessment → Planning → Memo; Full mode adds three parallel stakeholder evaluators (Neutral, Citizen, ADEQ) followed by a Synthesis agent before the final memo.",
    highlights: [
      "Sequential 6-agent pipeline: Assessment, Planning, Neutral / Citizen / ADEQ Evaluators, Synthesis, and Policy Memo agents",
      "Evaluates policy ideas across 7 user-weighted criteria (effectiveness, equity, feasibility, liberty, etc.) with CAP citations",
      "Generates a formal one-page executive policy memo (400–450 words) addressed to the appropriate City of Phoenix recipient",
      "Full mode synthesizes three parallel stakeholder evaluator reports into consensus findings and an overall readiness rating",
      "React + Vite frontend with FastAPI backend; Pydantic v2 schemas enforced at every agent boundary",
    ],
    tags: ["Claude AI", "FastAPI", "React", "Vite", "Pydantic", "Multi-Agent", "RAG", "Python"],
    links: [{ label: "GitHub", href: "https://github.com/Madumita24/Policy-Generator", icon: "github" }],
  },
  {
    n: "03",
    year: "Apr 2026",
    title: "AI-Powered Task Management System",
    subtitle: "Applied Engineering Assessment",
    desc: "26 production-ready endpoints across 8 controllers delivered in 3 days — covering task intelligence, multi-agent planning, multimodal input, and reporting in an NX monorepo.",
    longDesc:
      "An end-to-end task management platform built as an applied engineering assessment, delivering 26 production-ready REST endpoints across 8 controllers in 3 days. The system covers task intelligence, multi-agent planning, multimodal input handling, and reporting. Semantic search is powered by pgvector (IVFFlat) with OpenAI text-embedding-3-small achieving ~200–300ms end-to-end retrieval. Architected as an NX monorepo with a NestJS backend and Angular frontend, with clean modular separation across agent execution, insights, and auth layers.",
    highlights: [
      "Delivered 26 production-ready endpoints across 8 controllers in 3 days as an applied engineering assessment",
      "Semantic search using pgvector (IVFFlat) and OpenAI text-embedding-3-small with ~200–300ms end-to-end retrieval",
      "HNSW migration path documented for scale beyond IVFFlat limits",
      "NX monorepo with NestJS backend and Angular frontend — modular separation across agent execution, insights, and auth",
      "Covered task intelligence, multi-agent planning, multimodal input, and reporting in a single cohesive system",
    ],
    tags: ["NestJS", "Angular", "pgvector", "OpenAI", "NX Monorepo", "TypeScript", "PostgreSQL"],
    links: [{ label: "GitHub", href: "https://github.com/Madumita24/Task-management", icon: "github" }],
  },
  {
    n: "04",
    year: "Apr 2026",
    title: "ARIA — Autonomous Risk Intelligence Agent",
    subtitle: "Real-Time Industrial Monitoring Platform",
    desc: "Real-time platform tracking 90 assets and 175 sensors with Z-score anomaly detection, multi-sensor correlation scoring, and a RAG-powered GPT-4o operator assistant with automated work order generation.",
    longDesc:
      "ARIA is a real-time industrial monitoring platform tracking 90 assets and 175 sensors across 5 areas. Z-score anomaly detection and multi-sensor correlation scoring flag incidents with sub-200ms alert detection per incoming reading. A RAG-powered AI operator assistant built on GPT-4o provides full SOP context, automated work order generation across 6 alert types, and SMTP-based critical alert notifications. The end-to-end data pipeline runs: Kafka producer → WebSocket bridge → live dashboard, with a 5-minute duplicate-alert throttle to prevent notification fatigue.",
    highlights: [
      "Real-time monitoring of 90 assets and 175 sensors across 5 industrial areas",
      "Z-score anomaly detection and multi-sensor correlation scoring with sub-200ms alert detection",
      "RAG-powered AI operator assistant using GPT-4o with full SOP context",
      "Automated work order generation across 6 alert types with SMTP-based critical notifications",
      "End-to-end pipeline: Kafka producer → WebSocket bridge → live dashboard with 5-minute duplicate-alert throttle",
    ],
    tags: ["Kafka", "WebSocket", "GPT-4o", "RAG", "Python", "FastAPI", "Docker"],
    links: [{ label: "GitHub", href: "https://github.com/MithunShivakoti/aria-platform", icon: "github" }],
  },
  {
    n: "05",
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
      { label: "GitHub",   href: "https://github.com/Madumita24/feelin", icon: "github"   },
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
