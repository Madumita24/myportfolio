import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github } from "lucide-react";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

const GITHUB_USER = "Madumita24";
const API_BASE = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}`;

const CELL  = 11;
const GAP   =  2;
const WEEKS = 52;

// Plum/lavender colour ramp for levels 0-4
const LEVEL_COLOR = [
  "hsl(var(--border))",            // 0 — empty, fully opaque so cells are always visible
  "hsl(var(--lavender) / 0.55)",   // 1 — light activity
  "hsl(var(--lavender) / 0.85)",   // 2 — moderate
  "hsl(var(--plum) / 0.7)",        // 3 — high
  "hsl(var(--plum))",              // 4 — peak
] as const;

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

type Day  = { date: string; count: number; level: 0|1|2|3|4 };
type Week = Day[];

const buildWeeks = (days: Day[]): Week[] => {
  const slice = days.slice(-(WEEKS * 7));
  const weeks: Week[] = [];
  for (let i = 0; i < slice.length; i += 7) weeks.push(slice.slice(i, i + 7));
  return weeks;
};

const monthLabels = (weeks: Week[]) => {
  const out: { label: string; col: number }[] = [];
  let last = -1;
  weeks.forEach((w, col) => {
    const m = new Date(w[0].date).getMonth();
    if (m !== last) { out.push({ label: MONTHS[m], col }); last = m; }
  });
  return out;
};

/* ── Skeleton while loading ─────────────────────────────────────── */
const Skeleton = () => (
  <div className="flex gap-[2px] overflow-x-auto pb-1">
    {Array.from({ length: WEEKS }).map((_, wi) => (
      <div key={wi} className="flex flex-col gap-[2px]">
        {Array.from({ length: 7 }).map((_, di) => (
          <div
            key={di}
            className="rounded-[2px] animate-pulse bg-border/50"
            style={{ width: CELL, height: CELL }}
          />
        ))}
      </div>
    ))}
  </div>
);

/* ── Main component ─────────────────────────────────────────────── */
export const GitHubActivity = () => {
  const [weeks,   setWeeks]   = useState<Week[]  | null>(null);
  const [total,   setTotal]   = useState<number  | null>(null);
  const [error,   setError]   = useState(false);
  const [hovered, setHovered] = useState<Day | null>(null);

  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    const now  = new Date();
    const year = now.getFullYear();
    // Fetch current + previous year so the 52-week window is always full
    Promise.all([
      fetch(`${API_BASE}?y=${year - 1}`).then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
      fetch(`${API_BASE}?y=${year}`    ).then((r) => { if (!r.ok) throw new Error(); return r.json(); }),
    ])
      .then(([prev, curr]) => {
        const merged: Day[] = [
          ...(prev.contributions as Day[]),
          ...(curr.contributions as Day[]),
        ].sort((a, b) => a.date.localeCompare(b.date));
        const built = buildWeeks(merged);
        setWeeks(built);
        setTotal(built.flat().reduce((s, d) => s + d.count, 0));
      })
      .catch(() => setError(true));
  }, []);

  const labels = weeks ? monthLabels(weeks) : [];

  return (
    <section className="relative py-16">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section header */}
        <Reveal className="mb-12">
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">
            <ScrambleText text="05 — Commit History" />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            Shipped on <em className="text-gradient">Saturdays</em> too.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            Research experiments, production deployments, and late-night fixes — every square is a step forward.
          </p>
        </Reveal>

        <motion.div
          ref={ref}
          className="rounded-3xl bg-background/80 backdrop-blur border border-border/60 shadow-card p-7 lg:p-9"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 24 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-5 gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Github className="w-5 h-5 text-plum" />
              <span className="font-serif text-xl text-foreground">GitHub Activity</span>
              {total !== null && (
                <span className="text-sm text-muted-foreground">
                  — {total.toLocaleString()} contributions in the last year
                </span>
              )}
            </div>
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.18em] text-plum/60 hover:text-plum transition-smooth inline-flex items-center gap-1.5"
            >
              {GITHUB_USER}
              <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2.5 9.5l7-7M4 2.5h5.5v5.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          {/* Hover info line */}
          <div className="h-5 mb-2 text-[11px] text-muted-foreground">
            {hovered
              ? `${hovered.count} contribution${hovered.count !== 1 ? "s" : ""} on ${new Date(hovered.date + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}`
              : ""}
          </div>

          {error ? (
            <div className="text-sm text-muted-foreground py-6 text-center">
              Couldn't load contribution data.{" "}
              <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" className="text-plum hover:underline">
                View on GitHub ↗
              </a>
            </div>
          ) : !weeks ? (
            <Skeleton />
          ) : (
            <div className="overflow-x-auto pb-1">
              {/* Month labels */}
              <div className="flex mb-1" style={{ gap: GAP }}>
                {Array.from({ length: WEEKS }).map((_, wi) => {
                  const lbl = labels.find((l) => l.col === wi);
                  return (
                    <div
                      key={wi}
                      className="text-[9px] text-muted-foreground shrink-0"
                      style={{ width: CELL, textAlign: "left" }}
                    >
                      {lbl ? lbl.label : ""}
                    </div>
                  );
                })}
              </div>

              {/* Grid — column-major (week → day) */}
              <div className="flex" style={{ gap: GAP }}>
                {weeks.map((week, wi) => (
                  <motion.div
                    key={wi}
                    className="flex flex-col shrink-0"
                    style={{ gap: GAP }}
                    initial={{ opacity: 0, scaleY: 0.4 }}
                    animate={inView ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0.4 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.05 + wi * 0.008,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ gap: GAP, transformOrigin: "bottom" }}
                  >
                    {week.map((day, di) => (
                      <div
                        key={di}
                        className="rounded-[2px] transition-transform hover:scale-125 cursor-default"
                        style={{
                          width:      CELL,
                          height:     CELL,
                          background: LEVEL_COLOR[day.level],
                        }}
                        onMouseEnter={() => setHovered(day)}
                        onMouseLeave={() => setHovered(null)}
                      />
                    ))}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Legend */}
          {weeks && (
            <div className="flex items-center gap-1.5 mt-4 justify-end">
              <span className="text-[10px] text-muted-foreground mr-0.5">Less</span>
              {LEVEL_COLOR.map((c, i) => (
                <div
                  key={i}
                  className="rounded-[2px]"
                  style={{ width: CELL, height: CELL, background: c }}
                />
              ))}
              <span className="text-[10px] text-muted-foreground ml-0.5">More</span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
