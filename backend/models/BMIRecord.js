const mongoose = require("mongoose");

const BMIRecordSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    weightKg: { type: Number, required: true },
    heightCm: { type: Number, required: true },
    bmi: { type: Number, required: true },
    category: {
      type: String,
      enum: ["underweight", "normal", "overweight", "obese"],
      required: true,
    },
    bodyFatEstimate: { type: Number },
    note: { type: String, trim: true, maxlength: 280 },
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

BMIRecordSchema.index({ user: 1, recordedAt: -1 });

module.exports = mongoose.model("BMIRecord", BMIRecordSchema);
