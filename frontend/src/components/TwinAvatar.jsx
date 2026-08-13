import React from "react";
import { motion } from "framer-motion";

const CATEGORY_COLOR = {
  underweight: "#F5A623",
  normal: "#34E2B4",
  overweight: "#F5A623",
  obese: "#FF5C6C",
};

const CATEGORY_LABEL = {
  underweight: "Underweight",
  normal: "Balanced",
  overweight: "Elevated",
  obese: "High Risk",
};

/**
 * TwinAvatar — the app's signature element.
 * A humanoid silhouette rendered as a single glowing stroke that "draws itself" in,
 * ringed by pulsing vitals rings, with a slow scan-line sweep to sell the
 * "digital twin telemetry" concept. Color and pulse speed respond to BMI category.
 */
const TwinAvatar = ({ category = "normal", bmi = 22.0, size = 320 }) => {
  const color = CATEGORY_COLOR[category] || CATEGORY_COLOR.normal;
  const pulseDuration = category === "obese" ? 1.1 : category === "overweight" ? 1.6 : 2.2;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`Digital twin avatar, category ${CATEGORY_LABEL[category]}, BMI ${bmi}`}
    >
      {/* Pulsing vitals rings */}
      {[0, 0.5, 1].map((delay) => (
        <motion.span
          key={delay}
          className="absolute rounded-full border"
          style={{ borderColor: color, width: "70%", height: "70%" }}
          initial={{ scale: 0.9, opacity: 0.6 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{ duration: pulseDuration, repeat: Infinity, delay, ease: "easeOut" }}
        />
      ))}

      {/* Rotating dashed orbit */}
      <motion.svg
        className="absolute"
        width={size}
        height={size}
        viewBox="0 0 320 320"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <circle
          cx="160"
          cy="160"
          r="140"
          fill="none"
          stroke={color}
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray="2 10"
        />
      </motion.svg>

      {/* Humanoid silhouette, self-drawing stroke */}
      <svg width={size * 0.55} height={size * 0.85} viewBox="0 0 120 190" className="relative z-10">
        <defs>
          <linearGradient id="twinGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.35" />
          </linearGradient>
          <filter id="twinGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <motion.path
          d="M60 8 a18 18 0 1 0 0.01 0 Z
             M60 32 L60 100
             M60 45 L28 85
             M60 45 L92 85
             M60 100 L38 178
             M60 100 L82 178"
          fill="none"
          stroke="url(#twinGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#twinGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </svg>

      {/* Scan sweep */}
      <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
        <motion.div
          className="absolute left-0 right-0 h-16"
          style={{
            background: `linear-gradient(to bottom, transparent, ${color}33, transparent)`,
          }}
          initial={{ top: "-20%" }}
          animate={{ top: "110%" }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Readout */}
      <div className="absolute -bottom-2 flex flex-col items-center">
        <span className="font-mono text-2xl font-bold" style={{ color }}>
          {bmi.toFixed(1)}
        </span>
        <span className="font-mono text-[11px] tracking-widest uppercase text-muted">
          {CATEGORY_LABEL[category] || "Balanced"}
        </span>
      </div>
    </div>
  );
};

export default TwinAvatar;
