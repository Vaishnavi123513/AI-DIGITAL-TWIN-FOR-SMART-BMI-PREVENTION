import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import BMICard from "../components/BMICard";
import TrendChart from "../components/TrendChart";

const Dashboard = () => {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ weightKg: "", heightCm: user?.heightCm || "", note: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadRecords = async () => {
    setLoading(true);
    try {
      const res = await api.get("/bmi");
      setRecords(res.data.records);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await api.post("/bmi", {
        weightKg: Number(form.weightKg),
        heightCm: Number(form.heightCm),
        note: form.note,
      });
      setForm({ ...form, weightKg: "", note: "" });
      await loadRecords();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save record");
    } finally {
      setSaving(false);
    }
  };

  const latest = records[records.length - 1];
  const chartData = records.map((r) => ({
    label: new Date(r.recordedAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    bmi: r.bmi,
    weight: r.weightKg,
  }));

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <motion.h1
        className="font-display text-3xl font-bold"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Dashboard
      </motion.h1>
      <p className="text-muted mt-1">Track your data — your twin updates from what you log here.</p>

      <div className="grid md:grid-cols-3 gap-4 mt-8">
        <BMICard label="Current BMI" value={latest ? latest.bmi.toFixed(1) : "—"} category={latest?.category} />
        <BMICard label="Latest weight" value={latest ? latest.weightKg : "—"} unit="kg" />
        <BMICard
          label="Est. body fat"
          value={latest?.bodyFatEstimate != null ? latest.bodyFatEstimate : "—"}
          unit="%"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <motion.form
          onSubmit={handleSubmit}
          className="card p-6 flex flex-col gap-4 md:col-span-1"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="font-display font-semibold">Log a new reading</h2>
          <input
            required
            type="number"
            step="0.1"
            placeholder="Weight (kg)"
            className="input-field"
            value={form.weightKg}
            onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
          />
          <input
            required
            type="number"
            placeholder="Height (cm)"
            className="input-field"
            value={form.heightCm}
            onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
          />
          <input
            placeholder="Note (optional)"
            className="input-field"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />
          {error && <p className="text-coral text-sm">{error}</p>}
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-60">
            {saving ? "Saving..." : "Save reading"}
          </button>
        </motion.form>

        <motion.div
          className="card p-6 md:col-span-2"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="font-display font-semibold mb-2">BMI trend</h2>
          {chartData.length > 1 ? (
            <TrendChart data={chartData} dataKey="bmi" xKey="label" />
          ) : (
            <p className="text-muted text-sm py-16 text-center">
              {loading ? "Loading..." : "Log at least two readings to see your trend."}
            </p>
          )}
        </motion.div>
      </div>

      <div className="card p-6 mt-6">
        <h2 className="font-display font-semibold mb-4">History</h2>
        {records.length === 0 ? (
          <p className="text-muted text-sm">No readings yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-muted text-left font-mono text-xs uppercase tracking-wider border-b border-line">
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Weight</th>
                  <th className="py-2 pr-4">BMI</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4">Note</th>
                </tr>
              </thead>
              <tbody>
                {[...records].reverse().map((r) => (
                  <tr key={r._id} className="border-b border-line/50">
                    <td className="py-2 pr-4">{new Date(r.recordedAt).toLocaleDateString()}</td>
                    <td className="py-2 pr-4">{r.weightKg} kg</td>
                    <td className="py-2 pr-4 font-mono">{r.bmi.toFixed(1)}</td>
                    <td className="py-2 pr-4 capitalize">{r.category}</td>
                    <td className="py-2 pr-4 text-muted">{r.note || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
