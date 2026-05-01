import { motion, useInView, Variants } from "framer-motion";
import { ReactNode, useRef } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  rotate?: number;
  scale?: number;
  as?: "div" | "section" | "article" | "li" | "h2" | "h3" | "p";
};

export const Reveal = ({ children, className, delay = 0, y = 60, rotate = 0, scale = 0.96, as = "div" }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const variants: Variants = {
    hidden: { opacity: 0, y, rotateX: rotate, scale, filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const MotionTag: any = (motion as any)[as];
  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
    >
      {children}
    </MotionTag>
  );
};

export const RevealStagger = ({ children, className, stagger = 0.08 }: { children: ReactNode; className?: string; stagger?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
    >
      {children}
    </motion.div>
  );
};

export const RevealItem = ({ children, className, y = 40 }: { children: ReactNode; className?: string; y?: number }) => {
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1200, transformStyle: "preserve-3d" }}
      variants={{
        hidden: { opacity: 0, y, rotateX: 12, scale: 0.96, filter: "blur(6px)" },
        show: { opacity: 1, y: 0, rotateX: 0, scale: 1, filter: "blur(0px)", transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  );
};
