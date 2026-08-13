import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import TwinAvatar from "../components/TwinAvatar";
import TrendChart from "../components/TrendChart";

const RISK_COLOR = (score) => {
  if (score < 30) return "text-mint";
  if (score < 60) return "text-amber";
  return "text-coral";
};

const DigitalTwin = () => {
  const [twin, setTwin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState("");

  const loadTwin = async () => {
    setLoading(true);
    try {
      const res = await api.get("/twin");
      setTwin(res.data.twin);
    } catch {
      setTwin(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTwin();
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    setError("");
    try {
      const res = await api.post("/twin/sync");
      setTwin(res.data.twin);
    } catch (err) {
      setError(err.response?.data?.message || "Sync failed — log a BMI reading first.");
    } finally {
      setSyncing(false);
    }
  };

  const projectionData = (twin?.projection12Weeks || []).map((p) => ({
    label: `W${p.week}`,
    bmi: p.projectedBmi,
    weight: p.projectedWeightKg,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <motion.h1
            className="font-display text-3xl font-bold"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Your Digital Twin
          </motion.h1>
          <p className="text-muted mt-1">A live simulation built from your BMI history.</p>
        </div>
        <button onClick={handleSync} disabled={syncing} className="btn-primary disabled:opacity-60">
          {syncing ? "Syncing..." : "Sync twin"}
        </button>
      </div>

      {error && <p className="text-coral text-sm mt-4">{error}</p>}

      {loading ? (
        <p className="text-muted mt-10 text-center">Loading twin...</p>
      ) : !twin ? (
        <div className="card p-10 mt-8 text-center">
          <p className="text-muted">
            No twin synced yet. Log a BMI reading on your Dashboard, then hit "Sync twin".
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <motion.div
            className="card p-8 flex flex-col items-center justify-center md:col-span-1"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <TwinAvatar category={twin.currentCategory} bmi={twin.currentBmi} size={260} />
          </motion.div>

          <motion.div
            className="card p-6 md:col-span-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted">Risk score</span>
                <div className={`font-display text-4xl font-bold ${RISK_COLOR(twin.riskScore)}`}>
                  {twin.riskScore}
                  <span className="text-lg text-muted">/100</span>
                </div>
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-muted">Weekly trend</span>
                <div className="font-display text-4xl font-bold">
                  {twin.trendSlopePerWeek > 0 ? "+" : ""}
                  {twin.trendSlopePerWeek}
                  <span className="text-lg text-muted"> kg/wk</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display font-semibold mb-2">12-week projection</h3>
              {projectionData.length > 0 ? (
                <TrendChart data={projectionData} dataKey="bmi" xKey="label" color="#F5A623" />
              ) : (
                <p className="text-muted text-sm">Not enough data to project yet.</p>
              )}
            </div>
          </motion.div>

          <motion.div
            className="card p-6 md:col-span-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="font-display font-semibold mb-4">Recommendations</h3>
            <ul className="grid md:grid-cols-2 gap-3">
              {twin.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-mint font-mono mt-0.5">→</span>
                  <span className="text-ink/90">{rec}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default DigitalTwin;
