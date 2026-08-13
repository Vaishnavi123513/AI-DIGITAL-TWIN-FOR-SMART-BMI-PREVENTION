const mongoose = require("mongoose");

const DigitalTwinSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    currentBmi: { type: Number, default: 0 },
    currentCategory: { type: String, default: "normal" },
    trendSlopePerWeek: { type: Number, default: 0 }, // kg/week trend
    riskScore: { type: Number, default: 0 }, // 0-100 composite prevention risk score
    projection12Weeks: [
      {
        week: Number,
        projectedWeightKg: Number,
        projectedBmi: Number,
      },
    ],
    recommendations: [{ type: String }],
    lastSyncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DigitalTwin", DigitalTwinSchema);
