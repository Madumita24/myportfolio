import { Award, GraduationCap, ShieldCheck } from "lucide-react";

const education = [
  {
    school: "Arizona State University",
    degree: "M.S. Data Science, Analytics & Engineering",
    gpa: "GPA 3.87 / 4.0",
    date: "Aug 2024 — May 2026",
    place: "Tempe, AZ",
  },
  {
    school: "Vellore Institute of Technology",
    degree: "B.Tech Computer Science · AI Specialization",
    gpa: "GPA 3.7 / 4.0",
    date: "Aug 2020 — Jun 2024",
    place: "AP, India",
  },
];

const certs = [
  "AWS Certified Solutions Architect — Associate (SAA-C03)",
  "AWS Certified Machine Learning — Associate (MLA-C01)",
  "Spark Challenge Skill Badge: AI Architect — ASU",
];

export const Credentials = () => {
  return (
    <section className="relative py-32 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Honor */}
          <div className="p-8 rounded-3xl bg-gradient-primary text-primary-foreground shadow-elegant relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary-glow/40 blur-2xl" />
            <Award className="w-8 h-8 mb-6 opacity-80" />
            <div className="text-xs uppercase tracking-[0.3em] opacity-80 mb-3">Honor</div>
            <h3 className="font-serif text-3xl leading-tight mb-3">
              MS Thesis Outstanding Student Award
            </h3>
            <p className="text-sm opacity-80">
              Spring 2026 · School of Computing and Augmented Intelligence, Arizona State University.
            </p>
          </div>

          {/* Education */}
          <div className="p-8 rounded-3xl bg-background border border-border/60 shadow-card">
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
          </div>

          {/* Certifications */}
          <div className="p-8 rounded-3xl bg-background border border-border/60 shadow-card">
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
          </div>
        </div>
      </div>
    </section>
  );
};