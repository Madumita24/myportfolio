import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Github, ExternalLink } from "lucide-react";

export type ProjectFull = {
  n: string;
  year: string;
  title: string;
  subtitle: string;
  desc: string;
  longDesc: string;
  highlights: string[];
  tags: string[];
  links: { label: string; href: string; icon: "github" | "external" }[];
};

export const ProjectDrawer = ({
  project,
  onClose,
}: {
  project: ProjectFull | null;
  onClose: () => void;
}) => {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            className="fixed inset-0 z-[210] bg-foreground/15 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            key="drawer-panel"
            className="fixed right-0 top-0 bottom-0 z-[211] w-full max-w-xl bg-background border-l border-border/60 shadow-elegant flex flex-col overflow-hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
          >
            {/* Header */}
            <div className="flex items-start justify-between px-8 pt-8 pb-5 border-b border-border/40 shrink-0">
              <div>
                <div className="font-serif text-6xl leading-none text-plum/20">{project.n}</div>
                <div className="text-xs uppercase tracking-[0.25em] text-plum mt-2">{project.year}</div>
              </div>
              <button
                onClick={onClose}
                className="mt-1 p-2 rounded-full hover:bg-blush/30 text-muted-foreground hover:text-foreground transition-smooth"
                aria-label="Close drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto flex-1 px-8 py-7 space-y-7">
              {/* Title block */}
              <div>
                <h2 className="font-serif text-3xl md:text-4xl leading-tight">{project.title}</h2>
                <p className="text-plum text-sm mt-2">{project.subtitle}</p>
              </div>

              <div className="h-px bg-border/60" />

              {/* Overview */}
              <p className="text-muted-foreground leading-relaxed text-[0.95rem]">{project.longDesc}</p>

              {/* What I built */}
              <div>
                <h3 className="font-serif text-xl text-foreground mb-4">What I built</h3>
                <ul className="space-y-3">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-plum/40 mt-[6px] shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech stack */}
              <div>
                <h3 className="font-serif text-xl text-foreground mb-4">Tech stack</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs rounded-full bg-blush/30 text-plum border border-blush/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-1 pb-6">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href === "#" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-plum/30 text-plum hover:bg-plum/5 transition-smooth"
                    >
                      {link.icon === "github" ? (
                        <Github className="w-4 h-4" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
