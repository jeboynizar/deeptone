"use client";

import { motion } from "framer-motion";

type PersonaCardProps = {
  title: string;
  role: string;
  description: string;
  accentClass: string;        // bv. "text-violet-400"
  glowColor: string;          // bv. "rgba(139,92,246,0.4)"
  visual: React.ReactNode;    // SVG / icon / placeholder
  onClick: () => void;        // gate + redirect handler
};

export default function PersonaCard({
  title,
  role,
  description,
  accentClass,
  glowColor,
  visual,
  onClick,
}: PersonaCardProps) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onClick}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      whileHover={{
        y: -4,
        boxShadow: `0 0 40px ${glowColor}`,
      }}
      className="
        group cursor-pointer
        rounded-2xl border border-slate-800
        bg-slate-950 p-8
        transition
        focus:outline-none focus:ring-2 focus:ring-slate-600
      "
    >
      {/* VISUAL / SYMBOL */}
      <motion.div
        initial={{ opacity: 0.35, scale: 0.95 }}
        whileHover={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="mb-6 text-5xl"
      >
        {visual}
      </motion.div>

      {/* TEXT */}
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-wide text-slate-500">
          {title}
        </p>

        <p className={`text-lg font-semibold ${accentClass}`}>
          {role}
        </p>

        <p className="text-sm text-slate-400 leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
