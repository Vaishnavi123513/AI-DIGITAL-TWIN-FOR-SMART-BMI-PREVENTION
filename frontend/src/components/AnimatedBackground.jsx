import React from "react";

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  size: 2 + Math.random() * 3,
  delay: Math.random() * 6,
  duration: 6 + Math.random() * 8,
}));

const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden grid-overlay">
      {PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-mint/40"
          style={{
            left: `${p.left}%`,
            top: "110%",
            width: p.size,
            height: p.size,
            animation: `floatUp ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.4; }
          100% { transform: translateY(-120vh); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default AnimatedBackground;
