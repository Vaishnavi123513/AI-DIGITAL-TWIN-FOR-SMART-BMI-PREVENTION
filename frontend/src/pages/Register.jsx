import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    gender: "other",
    heightCm: "",
    activityLevel: "moderate",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register({
        ...form,
        age: form.age ? Number(form.age) : undefined,
        heightCm: form.heightCm ? Number(form.heightCm) : undefined,
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <motion.div
        className="card p-8"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="font-display text-2xl font-bold">Build your twin</h1>
        <p className="text-muted text-sm mt-1">A few details to calibrate your simulation.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <input required placeholder="Full name" className="input-field" value={form.name} onChange={update("name")} />
          <input required type="email" placeholder="Email" className="input-field" value={form.email} onChange={update("email")} />
          <input
            required
            type="password"
            placeholder="Password (min 6 chars)"
            className="input-field"
            minLength={6}
            value={form.password}
            onChange={update("password")}
          />

          <div className="grid grid-cols-2 gap-4">
            <input type="number" placeholder="Age" className="input-field" value={form.age} onChange={update("age")} />
            <input
              type="number"
              placeholder="Height (cm)"
              className="input-field"
              value={form.heightCm}
              onChange={update("heightCm")}
            />
          </div>

          <select className="input-field" value={form.gender} onChange={update("gender")}>
            <option value="other">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <select className="input-field" value={form.activityLevel} onChange={update("activityLevel")}>
            <option value="sedentary">Sedentary (little exercise)</option>
            <option value="light">Light (1-3 days/week)</option>
            <option value="moderate">Moderate (3-5 days/week)</option>
            <option value="active">Active (6-7 days/week)</option>
            <option value="very_active">Very active (athlete)</option>
          </select>

          {error && <p className="text-coral text-sm">{error}</p>}

          <button type="submit" disabled={loading} className="btn-primary mt-2 disabled:opacity-60">
            {loading ? "Creating..." : "Create my twin"}
          </button>
        </form>

        <p className="text-muted text-sm mt-6 text-center">
          Already have a twin?{" "}
          <Link to="/login" className="text-mint hover:underline">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
