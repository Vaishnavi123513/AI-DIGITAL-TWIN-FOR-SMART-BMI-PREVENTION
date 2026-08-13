import React from "react";
import { motion } from "framer-motion";

const CATEGORY_STYLE = {
  underweight: { color: "text-amber", ring: "border-amber", label: "Underweight" },
  normal: { color: "text-mint", ring: "border-mint", label: "Normal" },
  overweight: { color: "text-amber", ring: "border-amber", label: "Overweight" },
  obese: { color: "text-coral", ring: "border-coral", label: "Obese" },
};

const BMICard = ({ label, value, unit, category }) => {
  const style = category ? CATEGORY_STYLE[category] : null;

  return (
    <motion.div
      className="card p-5 flex flex-col gap-2"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <span className="font-mono text-xs uppercase tracking-widest text-muted">{label}</span>
      <div className="flex items-baseline gap-2">
        <span className={`font-display text-3xl font-bold ${style ? style.color : "text-ink"}`}>
          {value}
        </span>
        {unit && <span className="text-muted text-sm">{unit}</span>}
      </div>
      {style && (
        <span className={`inline-block w-fit text-[11px] font-mono px-2 py-0.5 rounded-full border ${style.ring} ${style.color}`}>
          {style.label}
        </span>
      )}
    </motion.div>
  );
};

export default BMICard;
