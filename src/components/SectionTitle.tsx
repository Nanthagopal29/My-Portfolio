import { motion } from "motion/react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const SectionTitle = ({ title, subtitle, className = "" }: SectionTitleProps) => (
  <div className={`mb-12 ${className}`}>
    <motion.h1 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-3"
    >
      {title}
    </motion.h1>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-slate-600 max-w-2xl text-base md:text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      animate={{ width: 80 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="h-1 bg-blue-600 mt-4 rounded-full" 
    />
  </div>
);
