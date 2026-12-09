"use client";

import { motion } from "framer-motion";

interface RevealTextProps {
  text: string;
  /** Words (without punctuation) rendered in the accent colour. */
  highlight?: string[];
  as?: "h2" | "h3" | "p";
  id?: string;
  className?: string;
}

/** Word-by-word masked reveal for section headings. */
export function RevealText({
  text,
  highlight = [],
  as = "h2",
  id,
  className,
}: RevealTextProps) {
  const Component = motion[as];
  const words = text.split(" ");

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: 0.06 }}
    >
      {words.map((word, i) => {
        const isAccent = highlight.includes(word.replace(/[^\w'-]/g, ""));
        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top"
          >
            <motion.span
              className={`inline-block ${isAccent ? "text-accent" : ""}`}
              variants={{
                hidden: { y: "110%" },
                visible: {
                  y: "0%",
                  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </Component>
  );
}
