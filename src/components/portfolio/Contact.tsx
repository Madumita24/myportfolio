import { Mail, Phone, Github, Linkedin, ArrowUpRight, Download } from "lucide-react";
import { Reveal } from "./Reveal";

export const Contact = () => {
  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero opacity-40" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] rounded-full bg-blush/20 blur-3xl" />
      <Reveal className="relative max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <div className="text-xs uppercase tracking-[0.3em] text-plum mb-6">05 — Let's Connect</div>
        <h2 className="font-serif text-6xl md:text-8xl leading-[0.95] mb-8">
          Let's build something
          <br />
          <em className="text-gradient">thoughtful</em> together.
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          Open to ML Engineer & Applied Scientist roles starting Summer 2026. Always happy to chat about RAG, agentic systems, and reliable ML in production.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="mailto:mkarthi5@asu.edu"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-smooth"
          >
            <Mail className="w-4 h-4" />
            mkarthi5@asu.edu
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="/Madumita_Karthikeyan_Resume.pdf"
            download
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-plum/30 text-plum font-medium hover:bg-plum/5 transition-smooth"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <a href="tel:+916233206948" className="px-5 py-2.5 rounded-full bg-background/70 backdrop-blur border border-border hover:border-plum transition-smooth inline-flex items-center gap-2">
            <Phone className="w-4 h-4 text-plum" /> +91 62332 06948
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-full bg-background/70 backdrop-blur border border-border hover:border-plum transition-smooth inline-flex items-center gap-2">
            <Linkedin className="w-4 h-4 text-plum" /> LinkedIn
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-full bg-background/70 backdrop-blur border border-border hover:border-plum transition-smooth inline-flex items-center gap-2">
            <Github className="w-4 h-4 text-plum" /> GitHub
          </a>
        </div>
      </Reveal>

      <footer className="relative mt-24 pt-10 border-t border-border/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="font-serif text-xl">
            <span className="text-gradient">Madumita Karthikeyan</span>
          </div>
          <div>© {new Date().getFullYear()} · Designed & engineered with care.</div>
        </div>
      </footer>
    </section>
  );
};