import { Mail, Phone, Github, Linkedin, ArrowUpRight, Download, Check, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { Reveal } from "./Reveal";
import { ScrambleText } from "./ScrambleText";
import { MagneticButton } from "./MagneticButton";

// ─── Fill these in from your EmailJS dashboard (emailjs.com) ───────────────
const EMAILJS_SERVICE_ID  = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY  = "YOUR_PUBLIC_KEY";
// ───────────────────────────────────────────────────────────────────────────

const EMAIL = "mkarthi5@asu.edu";

/* ── Copy-email pill button ─────────────────────────────────────────────── */
const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    if (copied) return;
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    toast.success("Email copied!", { description: EMAIL, duration: 2500 });
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <MagneticButton>
      <button
        onClick={handleCopy}
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-primary text-primary-foreground font-medium shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-smooth select-none"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "check" : "mail"} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.18 }}>
            {copied ? <Check className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
          </motion.span>
        </AnimatePresence>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={copied ? "copied" : "addr"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }}>
            {copied ? "Copied!" : EMAIL}
          </motion.span>
        </AnimatePresence>
        {!copied && <ArrowUpRight className="w-4 h-4" />}
      </button>
    </MagneticButton>
  );
};

/* ── Contact form ───────────────────────────────────────────────────────── */
type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full rounded-xl bg-background/60 border border-border/70 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-plum focus:outline-none transition-smooth";
const labelClass = "block text-[10px] uppercase tracking-[0.2em] text-plum/70 mb-1.5";

const ContactForm = () => {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, message: form.message, to_name: "Madumita", reply_to: form.email },
        EMAILJS_PUBLIC_KEY,
      );
      setStatus("success");
    } catch {
      setStatus("error");
      toast.error("Couldn't send — try the email button above.");
    }
  };

  return (
    <div className="rounded-3xl bg-background/80 backdrop-blur border border-border/60 shadow-card overflow-hidden">
      {/* Gradient accent */}
      <div className="h-[3px] w-full bg-gradient-to-r from-plum via-lavender to-blush" />

      <div className="p-8">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            /* ── Success state ── */
            <motion.div
              key="success"
              className="flex flex-col items-center justify-center py-10 gap-4 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 20 }}
              >
                <Check className="w-7 h-7 text-primary-foreground" />
              </motion.div>
              <h3 className="font-serif text-2xl text-foreground">Message sent!</h3>
              <p className="text-sm text-muted-foreground max-w-xs">
                Thanks for reaching out, {form.name.split(" ")[0]}. I'll get back to you soon.
              </p>
              <button
                onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
                className="mt-2 text-xs text-plum/60 hover:text-plum underline underline-offset-4 transition-smooth"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            /* ── Form ── */
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div>
                <label className={labelClass}>Name</label>
                <input
                  type="text" required value={form.name} onChange={set("name")}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Email</label>
                <input
                  type="email" required value={form.email} onChange={set("email")}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Message</label>
                <textarea
                  required rows={4} value={form.message} onChange={set("message")}
                  placeholder="What's on your mind?"
                  className={`${inputClass} resize-none`}
                />
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-medium shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-smooth disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {status === "sending" ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                ) : (
                  <><Send className="w-4 h-4" /> Send message</>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* ── Section ────────────────────────────────────────────────────────────── */
export const Contact = () => (
  <section id="contact" className="relative py-32 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-hero opacity-40" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] rounded-full bg-blush/20 blur-3xl" />

    <div className="relative max-w-6xl mx-auto px-6 lg:px-10">
      <div className="grid lg:grid-cols-2 gap-16 items-start">

        {/* ── Left: header + links ── */}
        <Reveal>
          <div className="text-xs uppercase tracking-[0.3em] text-plum mb-6">
            <ScrambleText text="06 — Let's Connect" />
          </div>
          <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] mb-6">
            Let's build something
            <br />
            <em className="text-gradient">thoughtful</em> together.
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Open to ML Engineer & Applied Scientist roles starting Summer 2026. Always happy to chat about RAG, agentic systems, and reliable ML in production.
          </p>

          <div className="flex flex-wrap gap-4 mb-10">
            <CopyEmailButton />
            <MagneticButton>
              <a
                href="/Madumita_Karthikeyan_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-plum/30 text-plum font-medium hover:bg-plum/5 transition-smooth"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </MagneticButton>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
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

        {/* ── Right: form ── */}
        <Reveal delay={0.15} y={40}>
          <ContactForm />
        </Reveal>
      </div>
    </div>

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
