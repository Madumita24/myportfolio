import { Reveal, RevealStagger, RevealItem } from "./Reveal";
import { ScrambleText } from "./ScrambleText";

export const About = () => {
  return (
    <section id="about" className="relative py-32">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-xl pointer-events-none" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <Reveal className="lg:col-span-4">
            <div className="text-xs uppercase tracking-[0.3em] text-plum mb-6"><ScrambleText text="01 — About" /></div>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05]">
              Building <em className="text-gradient">intelligent</em> systems with{" "}
              <em className="text-gradient">intent</em>.
            </h2>
          </Reveal>
          <RevealStagger className="lg:col-span-7 lg:col-start-6 space-y-6 text-lg leading-relaxed text-muted-foreground">
            <RevealItem><p>
              I'm a Master's student in Data Science, Analytics & Engineering at{" "}
              <span className="text-foreground font-medium">Arizona State University</span>, graduating May 2026 with a 3.87 GPA and the MS Thesis Outstanding Student Award.
            </p></RevealItem>
            <RevealItem><p>
              My work spans the full ML lifecycle — from feature engineering and model development to deploying retrieval-augmented and multi-agent LLM systems in production. I love the moment a messy dataset becomes a system that quietly makes someone's day easier.
            </p></RevealItem>
            <RevealItem><p>
              Currently researching <span className="text-foreground font-medium">latent topological forecasting</span> for hydrological reservoir systems, and architecting GenAI tools for civic policy at ASU.
            </p></RevealItem>
            <RevealItem><div className="grid grid-cols-2 gap-6 pt-6">
              <div className="p-6 rounded-2xl bg-background/80 backdrop-blur border border-border/60 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-smooth">
                <div className="font-serif text-3xl text-plum mb-1">M.S.</div>
                <div className="text-sm">Data Science · ASU</div>
              </div>
              <div className="p-6 rounded-2xl bg-background/80 backdrop-blur border border-border/60 shadow-card hover:-translate-y-1 hover:shadow-elegant transition-smooth">
                <div className="font-serif text-3xl text-plum mb-1">B.Tech</div>
                <div className="text-sm">CS w/ AI · VIT</div>
              </div>
            </div></RevealItem>
          </RevealStagger>
        </div>
      </div>
    </section>
  );
};