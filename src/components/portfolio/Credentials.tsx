import { useState, useEffect } from "react";
import { Award, GraduationCap, ShieldCheck, X, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

const education = [
  {
    school: "Arizona State University",
    degree: "M.S. Data Science, Analytics & Engineering",
    gpa: "GPA 3.87 / 4.0",
    date: "Aug 2024 — May 2026",
  },
  {
    school: "Vellore Institute of Technology",
    degree: "B.Tech Computer Science · AI Specialization",
    gpa: "GPA 3.7 / 4.0",
    date: "Aug 2020 — Jun 2024",
  },
];

const certs = [
  "AWS Certified Solutions Architect — Associate (SAA-C03)",
  "AWS Certified Machine Learning — Associate (MLA-C01)",
  "Spark Challenge Skill Badge: AI Architect — ASU",
];

const CertificateLightbox = ({ onClose }: { onClose: () => void }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[250] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/90 backdrop-blur-2xl" />

      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] rounded-full bg-plum/10 blur-3xl pointer-events-none" />

      {/* Card */}
      <motion.div
        className="relative z-10 w-full max-w-2xl"
        initial={{ scale: 0.9, opacity: 0, y: 24 }}
        animate={{ scale: 1,   opacity: 1, y: 0  }}
        exit={{    scale: 0.9, opacity: 0, y: 24 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-3xl bg-background/95 backdrop-blur border border-border shadow-elegant overflow-hidden">
          {/* Top gradient bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-plum via-lavender to-blush" />

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
            <div>
              <p className="text-[10px] uppercase tracking-[0.25em] text-plum/70 mb-0.5">Spring 2026 · ASU</p>
              <p className="font-serif text-lg text-foreground leading-tight">MS Thesis Outstanding Student Award</p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-border/50 transition-smooth"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Certificate image */}
          <div className="p-5">
            <img
              src="/certificate.png"
              alt="MS Thesis Outstanding Student Award — Madumita Karthikeyan"
              className="w-full rounded-xl shadow-card"
            />
          </div>

          {/* Footer */}
          <div className="px-6 pb-5 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              School of Computing and Augmented Intelligence · Ira A. Fulton Schools of Engineering
            </p>
            <span className="text-[10px] uppercase tracking-[0.2em] text-plum/50">Esc to close</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Credentials = () => {
  const [showCert, setShowCert] = useState(false);

  return (
    <section className="relative py-32">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="mb-16">
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-4">
            <ScrambleText text="The foundations." />
          </div>
          <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
            Earned, not <em className="text-gradient">assumed</em>.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl">
            The degrees, awards, and certifications that ground the work.
          </p>
        </Reveal>

        <RevealStagger className="grid lg:grid-cols-3 gap-6" stagger={0.15}>

          {/* Honor — clickable */}
          <RevealItem>
            <div
              className="p-8 rounded-3xl bg-gradient-primary text-primary-foreground shadow-elegant relative overflow-hidden hover:-translate-y-2 transition-smooth cursor-pointer group h-full"
              onClick={() => setShowCert(true)}
            >
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary-glow/40 blur-2xl" />
              <Award className="w-8 h-8 mb-6 opacity-80" />
              <div className="text-xs uppercase tracking-[0.3em] opacity-80 mb-3">Honor</div>
              <h3 className="font-serif text-3xl leading-tight mb-3">
                MS Thesis Outstanding Student Award
              </h3>
              <p className="text-sm opacity-80">
                Spring 2026 · School of Computing and Augmented Intelligence, Arizona State University.
              </p>
              <div className="absolute bottom-5 right-5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] opacity-0 group-hover:opacity-70 transition-smooth">
                <ZoomIn className="w-3.5 h-3.5" /> View certificate
              </div>
            </div>
          </RevealItem>

          {/* Education */}
          <RevealItem className="p-8 rounded-3xl bg-background/85 backdrop-blur border border-border/60 shadow-card hover:-translate-y-2 hover:shadow-elegant transition-smooth">
            <GraduationCap className="w-8 h-8 mb-6 text-plum" />
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-3">Education</div>
            <div className="space-y-6">
              {education.map((e) => (
                <div key={e.school} className="border-l-2 border-lavender pl-4">
                  <h4 className="font-serif text-xl leading-tight">{e.school}</h4>
                  <div className="text-sm text-muted-foreground mt-1">{e.degree}</div>
                  <div className="text-xs text-plum mt-2">{e.gpa} · {e.date}</div>
                </div>
              ))}
            </div>
          </RevealItem>

          {/* Certifications */}
          <RevealItem className="p-8 rounded-3xl bg-background/85 backdrop-blur border border-border/60 shadow-card hover:-translate-y-2 hover:shadow-elegant transition-smooth">
            <ShieldCheck className="w-8 h-8 mb-6 text-plum" />
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-3">Certifications</div>
            <ul className="space-y-4">
              {certs.map((c) => (
                <li key={c} className="flex gap-3 text-sm">
                  <span className="text-plum shrink-0">✦</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </RevealItem>
        </RevealStagger>
      </div>

      <AnimatePresence>
        {showCert && <CertificateLightbox onClose={() => setShowCert(false)} />}
      </AnimatePresence>
    </section>
  );
};
