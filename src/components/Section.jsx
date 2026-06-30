import React from "react";
import { motion } from "framer-motion";

export function SectionHeader({ eyebrow, title, subtitle, center, action }) {
  return (
    <div className={`flex flex-col ${center ? "items-center text-center" : "sm:flex-row sm:items-end sm:justify-between"} gap-4 mb-10`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
        className={center ? "max-w-2xl" : ""}
      >
        {eyebrow && <span className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{eyebrow}</span>}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-2 text-balance">{title}</h2>
        {subtitle && <p className="text-muted-foreground mt-3 text-lg leading-relaxed">{subtitle}</p>}
      </motion.div>
      {action}
    </div>
  );
}

export function FadeIn({ children, delay = 0, className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay }} className={className}
    >
      {children}
    </motion.div>
  );
}