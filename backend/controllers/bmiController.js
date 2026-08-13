const BMIRecord = require("../models/BMIRecord");
const { calculateBMI, classifyBMI, estimateBodyFat } = require("../utils/bmiCalculator");

// @route POST /api/bmi
const addRecord = async (req, res) => {
  try {
    const { weightKg, heightCm, note, recordedAt } = req.body;
    if (!weightKg || !heightCm) {
      return res.status(400).json({ message: "weightKg and heightCm are required" });
    }

    const bmi = calculateBMI(weightKg, heightCm);
    const category = classifyBMI(bmi);
    const bodyFatEstimate = estimateBodyFat(bmi, req.user.age, req.user.gender);

    const record = await BMIRecord.create({
      user: req.user._id,
      weightKg,
      heightCm,
      bmi,
      category,
      bodyFatEstimate,
      note,
      recordedAt: recordedAt || Date.now(),
    });

    res.status(201).json({ record });
  } catch (error) {
    res.status(500).json({ message: "Failed to save BMI record", error: error.message });
  }
};

// @route GET /api/bmi
const getRecords = async (req, res) => {
  try {
    const records = await BMIRecord.find({ user: req.user._id }).sort({ recordedAt: 1 });
    res.json({ records });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch records", error: error.message });
  }
};

// @route DELETE /api/bmi/:id
const deleteRecord = async (req, res) => {
  try {
    const record = await BMIRecord.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!record) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Record deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete record", error: error.message });
  }
};

// @route GET /api/bmi/latest
const getLatest = async (req, res) => {
  try {
    const record = await BMIRecord.findOne({ user: req.user._id }).sort({ recordedAt: -1 });
    res.json({ record });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch latest record", error: error.message });
  }
};

module.exports = { addRecord, getRecords, deleteRecord, getLatest };
