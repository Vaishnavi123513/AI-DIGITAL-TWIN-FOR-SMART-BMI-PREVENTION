import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import TwinAvatar from "../components/TwinAvatar";

const FEATURES = [
  {
    title: "Live BMI telemetry",
    body: "Log weight in seconds and watch your BMI, category, and body-fat estimate update instantly.",
  },
  {
    title: "12-week projection",
    body: "A regression model reads your recent trend and forecasts where you're headed — before it happens.",
  },
  {
    title: "Prevention, not diagnosis",
    body: "Plain-language, activity-aware recommendations designed to nudge habits, not replace a doctor.",
  },
];

const Landing = () => {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <section className="grid md:grid-cols-2 gap-12 items-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-mint">
            AI Digital Twin · Preventive Health
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Your body has a twin.
            <br />
            <span className="text-mint">It sees where you're headed.</span>
          </h1>
          <p className="text-muted mt-6 text-lg max-w-lg">
            BioTwin builds a live simulation of your weight trajectory from your own data,
            surfacing BMI risk weeks before it becomes a problem — so prevention starts early.
          </p>
          <div className="flex gap-4 mt-8">
            <Link to="/register" className="btn-primary">
              Build my twin
            </Link>
            <Link to="/login" className="btn-ghost">
              I already have one
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <TwinAvatar category="normal" bmi={21.8} size={340} />
        </motion.div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 pb-24">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            className="card p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className="font-mono text-xs text-mint">0{i + 1}</span>
            <h3 className="font-display text-lg font-semibold mt-2">{f.title}</h3>
            <p className="text-muted text-sm mt-2">{f.body}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Landing;
