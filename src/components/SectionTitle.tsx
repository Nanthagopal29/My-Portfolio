import { motion } from "motion/react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
}

export const SectionTitle = ({
  title,
  subtitle,
  eyebrow,
  className = "",
}: SectionTitleProps) => (
  <div className={`mb-12 pb-8 border-b border-stone-200/80 ${className}`}>
    {eyebrow && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#1E3A8A] font-semibold mb-3"
      >
        <span className="w-5 h-[1px] bg-[#1E3A8A]" />
        <span>{eyebrow}</span>
      </motion.div>
    )}
    <motion.h1
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#111315] tracking-tight leading-[1.08]"
    >
      {title}
    </motion.h1>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-stone-600 max-w-2xl text-base md:text-lg mt-4 leading-relaxed"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);
