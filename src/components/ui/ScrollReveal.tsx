"use client";

import { motion, type Variants } from "framer-motion";

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Stagger direct <RevealItem> children instead of revealing as one block. */
  stagger?: number;
  as?: "div" | "li" | "ul" | "article";
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  stagger,
  as = "div",
}: ScrollRevealProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={
        stagger
          ? {
              hidden: {},
              visible: {
                transition: { staggerChildren: stagger, delayChildren: delay },
              },
            }
          : {
              hidden: item.hidden,
              visible: {
                ...(item.visible as object),
                transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
              },
            }
      }
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Component = motion[as];
  return (
    <Component className={className} variants={item}>
      {children}
    </Component>
  );
}
