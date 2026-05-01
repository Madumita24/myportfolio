import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const SKILLS = [
  { label: "Deep Learning",  sublabel: "PyTorch · TF",      value: 9,   desc: "CNNs, transformers & custom architectures across 5+ research projects" },
  { label: "NLP & LLMs",     sublabel: "LangChain · RAG",   value: 9,   desc: "RAG pipelines, multi-agent systems & prompt engineering in production" },
  { label: "Cloud & MLOps",  sublabel: "AWS · Docker",      value: 8,   desc: "SageMaker, Airflow & containerised ML pipelines on AWS" },
  { label: "Software Eng",   sublabel: "FastAPI · APIs",    value: 7.5, desc: "REST APIs, FastAPI backends & full-stack ML deployment" },
  { label: "Data Science",   sublabel: "Stats · EDA",       value: 8.5, desc: "Statistical modelling, EDA & feature engineering across structured data" },
  { label: "Research",       sublabel: "Thesis · TDA",      value: 8.5, desc: "Topological data analysis & hydrological forecasting for MS thesis" },
];

const N = SKILLS.length;
const VW = 520;
const VH = 430;
const CX = 260;
const CY = 220;
const R = 118;
const LABEL_DIST = 160;
const MAX = 10;
const GRIDS = [0.2, 0.4, 0.6, 0.8, 1.0];

const rad = (i: number) => (2 * Math.PI * i) / N - Math.PI / 2;

const pt = (i: number, frac: number) => ({
  x: CX + frac * R * Math.cos(rad(i)),
  y: CY + frac * R * Math.sin(rad(i)),
});

const makePath = (fracs: number[]) =>
  fracs.map((f, i) => {
    const p = pt(i, f);
    return `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  }).join(" ") + " Z";

const gridPath  = (frac: number) => makePath(Array.from({ length: N }, () => frac));
const DATA_PATH = makePath(SKILLS.map((s) => s.value / MAX));

const textAnchor = (i: number): "middle" | "start" | "end" => {
  const c = Math.cos(rad(i));
  if (Math.abs(c) < 0.25) return "middle";
  return c > 0 ? "start" : "end";
};

const labelPt = (i: number) => ({
  x: CX + LABEL_DIST * Math.cos(rad(i)),
  y: CY + LABEL_DIST * Math.sin(rad(i)),
});

// Position tooltip so it never overlaps the axis label
const tooltipTransform = (i: number) => {
  const c = Math.cos(rad(i));
  const s = Math.sin(rad(i));
  const tx = Math.abs(c) < 0.25 ? "-50%" : c > 0 ? "-104%" : "4%";
  const ty = s <= 0 ? "10px" : "calc(-100% - 10px)";
  return `translate(${tx}, ${ty})`;
};

export const RadarChart = () => {
  const svgRef  = useRef<SVGSVGElement>(null);
  const inView  = useInView(svgRef, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="relative w-full h-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full h-full"
        overflow="hidden"
        aria-label="Skill proficiency radar chart"
      >
        {/* Grid polygons */}
        {GRIDS.map((t, gi) => (
          <motion.path
            key={t}
            d={gridPath(t)}
            fill="none"
            style={{ stroke: "hsl(var(--border))" }}
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.05 + gi * 0.06 }}
          />
        ))}

        {/* Grid value labels */}
        {GRIDS.map((t) => {
          const p = pt(0, t);
          return (
            <motion.text
              key={`v-${t}`}
              x={p.x + 7} y={p.y}
              textAnchor="start" dominantBaseline="middle"
              fontSize="9"
              style={{ fill: "hsl(var(--muted-foreground))" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 0.55 : 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              {Math.round(t * MAX)}
            </motion.text>
          );
        })}

        {/* Axis lines */}
        {SKILLS.map((_, i) => {
          const end = pt(i, 1);
          return (
            <motion.line
              key={i}
              x1={CX} y1={CY} x2={end.x} y2={end.y}
              style={{ stroke: "hsl(var(--border))" }}
              strokeWidth="1"
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.06 }}
            />
          );
        })}

        {/* Filled area */}
        <motion.path
          d={DATA_PATH}
          style={{ fill: "hsl(var(--lavender) / 0.18)" }}
          stroke="none"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
        />

        {/* Stroke draw */}
        <motion.path
          d={DATA_PATH}
          fill="none"
          style={{ stroke: "hsl(var(--plum))" }}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
          transition={{
            pathLength: { duration: 1.5, delay: 0.55, ease: "easeInOut" },
            opacity:    { duration: 0.3,  delay: 0.55 },
          }}
        />

        {/* Data point dots + hit areas */}
        {SKILLS.map((s, i) => {
          const p = pt(i, s.value / MAX);
          return (
            <g key={i}>
              {/* Invisible hit area — easier to hover */}
              <circle
                cx={p.x} cy={p.y} r={14}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onMouseEnter={() => inView && setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              />
              <motion.circle
                cx={p.x} cy={p.y} r={5}
                style={{ fill: "hsl(var(--plum))", stroke: "hsl(var(--background))", pointerEvents: "none" }}
                strokeWidth="2"
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: hovered === i ? 1.55 : 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                transition={{
                  scale:   { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.4,  delay: 1.8 + i * 0.08 },
                }}
              />
            </g>
          );
        })}

        {/* Axis labels */}
        {SKILLS.map((s, i) => {
          const lp     = labelPt(i);
          const anchor = textAnchor(i);
          return (
            <motion.g
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: inView ? 1 : 0 }}
              transition={{ duration: 0.4, delay: 1.3 + i * 0.08 }}
            >
              <text
                x={lp.x} y={lp.y - 7}
                textAnchor={anchor} dominantBaseline="middle"
                fontSize="11.5" fontWeight="500"
                style={{ fill: "hsl(var(--foreground))", fontFamily: "Work Sans, system-ui, sans-serif" }}
              >
                {s.label}
              </text>
              <text
                x={lp.x} y={lp.y + 8}
                textAnchor={anchor} dominantBaseline="middle"
                fontSize="9.5"
                style={{ fill: "hsl(var(--muted-foreground))", fontFamily: "Work Sans, system-ui, sans-serif" }}
              >
                {s.sublabel}
              </text>
            </motion.g>
          );
        })}

        {/* Center dot */}
        <circle cx={CX} cy={CY} r={3} style={{ fill: "hsl(var(--plum) / 0.45)" }} />
      </svg>

      {/* Floating tooltip — rendered outside SVG so it's unclipped */}
      <AnimatePresence>
        {hovered !== null && (() => {
          const s = SKILLS[hovered];
          const p = pt(hovered, s.value / MAX);
          return (
            <motion.div
              key={hovered}
              className="absolute z-20 pointer-events-none w-[175px]"
              style={{
                left:      `${(p.x / VW) * 100}%`,
                top:       `${(p.y / VH) * 100}%`,
                transform: tooltipTransform(hovered),
              }}
              initial={{ opacity: 0, scale: 0.88, y: 4 }}
              animate={{ opacity: 1,  scale: 1,    y: 0 }}
              exit={{    opacity: 0,  scale: 0.88, y: 4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="rounded-xl bg-background/95 backdrop-blur border border-border shadow-elegant p-3 space-y-1.5">
                {/* Header row */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-foreground leading-none">{s.label}</span>
                  <span className="text-[11px] font-semibold text-plum leading-none">{s.value}/10</span>
                </div>
                {/* Progress bar */}
                <div className="h-[3px] rounded-full bg-border overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-plum to-lavender"
                    initial={{ width: 0 }}
                    animate={{ width: `${(s.value / MAX) * 100}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
                {/* Description */}
                <p className="text-[9.5px] text-muted-foreground leading-[1.45]">{s.desc}</p>
              </div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};
