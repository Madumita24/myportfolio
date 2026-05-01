import portrait from "@/assets/portrait.png";
import { ArrowDown, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-gradient-hero">
      {/* decorative blobs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-blush/40 blur-3xl animate-pulse-glow" />
      <div className="absolute top-40 -right-32 w-[30rem] h-[30rem] rounded-full bg-lavender/30 blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-primary-glow/20 blur-3xl animate-pulse-glow" style={{ animationDelay: "4s" }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-background/60 backdrop-blur border border-border/50 text-xs uppercase tracking-[0.2em] text-plum mb-8">
            <Sparkles className="w-3.5 h-3.5" />
            Available for Summer 2026
          </div>
          <h1 className="font-serif text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-tight text-foreground">
            Hi, I'm <em className="text-gradient not-italic">Madumita</em>
            <br />
            <span className="italic text-plum/80">a machine learning</span>
            <br />
            engineer.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground leading-relaxed">
            I design, train, and deploy production-grade ML systems — from{" "}
            <span className="text-plum font-medium">retrieval-augmented LLMs</span> and{" "}
            <span className="text-plum font-medium">multi-agent architectures</span> to cloud-native pipelines on AWS.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:shadow-glow transition-smooth hover:-translate-y-0.5"
            >
              Explore my work
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-plum/30 text-plum font-medium hover:bg-plum/5 transition-smooth"
            >
              Let's talk
            </a>
          </div>

          <div className="mt-14 flex items-center gap-8 text-sm text-muted-foreground">
            <div>
              <div className="font-serif text-3xl text-plum">3.87</div>
              <div>MS GPA · ASU</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-serif text-3xl text-plum">2×</div>
              <div>AWS Certified</div>
            </div>
            <div className="w-px h-10 bg-border" />
            <div>
              <div className="font-serif text-3xl text-plum">★</div>
              <div>MS Thesis Award '26</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-blush rounded-[3rem] blur-2xl opacity-60 animate-pulse-glow" />
            <div className="relative rounded-[3rem] overflow-hidden border border-background/60 shadow-elegant animate-float">
              <img
                src={portrait}
                alt="Stylized portrait of Madumita Karthikeyan"
                width={1024}
                height={1280}
                className="w-full h-auto"
              />
            </div>
            {/* floating chips */}
            <div className="absolute -left-6 top-10 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow">
              <span className="text-plum">⚡</span> PyTorch · LangChain
            </div>
            <div className="absolute -right-4 bottom-20 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow" style={{ animationDelay: "1.5s" }}>
              <span className="text-plum">☁</span> AWS · Docker
            </div>
            <div className="absolute -bottom-4 left-10 px-4 py-2 rounded-2xl bg-background/90 backdrop-blur border border-border shadow-card text-sm font-medium animate-float-slow" style={{ animationDelay: "3s" }}>
              <span className="text-plum">✦</span> RAG · Multi-Agent LLMs
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};