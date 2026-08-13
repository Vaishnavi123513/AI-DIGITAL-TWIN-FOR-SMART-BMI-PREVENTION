const BMIRecord = require("../models/BMIRecord");
const DigitalTwin = require("../models/DigitalTwin");
const { classifyBMI } = require("../utils/bmiCalculator");
const {
  projectForward,
  computeRiskScore,
  generateRecommendations,
} = require("../utils/predictionEngine");

// @route POST /api/twin/sync
// Recomputes the user's digital twin state from their full BMI history.
const syncTwin = async (req, res) => {
  try {
    const records = await BMIRecord.find({ user: req.user._id }).sort({ recordedAt: 1 });

    if (records.length === 0) {
      return res.status(400).json({ message: "Log at least one BMI record before syncing your twin" });
    }

    const latest = records[records.length - 1];
    const heightCm = req.user.heightCm || latest.heightCm;

    const { slope, projection } = projectForward(records, heightCm, 12);
    const riskScore = computeRiskScore(latest.bmi, slope, req.user.activityLevel);
    const recommendations = generateRecommendations(latest.category, slope, req.user.activityLevel);

    const twin = await DigitalTwin.findOneAndUpdate(
      { user: req.user._id },
      {
        user: req.user._id,
        currentBmi: latest.bmi,
        currentCategory: latest.category,
        trendSlopePerWeek: slope,
        riskScore,
        projection12Weeks: projection,
        recommendations,
        lastSyncedAt: Date.now(),
      },
      { upsert: true, new: true }
    );

    res.json({ twin });
  } catch (error) {
    res.status(500).json({ message: "Failed to sync digital twin", error: error.message });
  }
};

// @route GET /api/twin
const getTwin = async (req, res) => {
  try {
    const twin = await DigitalTwin.findOne({ user: req.user._id });
    if (!twin) return res.status(404).json({ message: "No digital twin found yet. Sync first." });
    res.json({ twin });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch digital twin", error: error.message });
  }
};

module.exports = { syncTwin, getTwin };
