/**
 * Optional seed script — populates a demo user with a realistic BMI history
 * so the dashboard/twin charts have data to show immediately.
 *
 * Run from backend/ folder context (needs its models + mongoose connection):
 *   node ../databases/seed.js
 */
require("dotenv").config({ path: "../backend/.env" });
const mongoose = require("mongoose");
const path = require("path");

const User = require(path.join(__dirname, "../backend/models/User"));
const BMIRecord = require(path.join(__dirname, "../backend/models/BMIRecord"));
const { calculateBMI, classifyBMI, estimateBodyFat } = require(path.join(
  __dirname,
  "../backend/utils/bmiCalculator"
));

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteOne({ email: "demo@biotwin.app" });
  const user = await User.create({
    name: "Demo User",
    email: "demo@biotwin.app",
    password: "password123",
    age: 24,
    gender: "male",
    heightCm: 175,
    activityLevel: "light",
  });

  await BMIRecord.deleteMany({ user: user._id });

  const startWeight = 82;
  const weeks = 10;
  const records = [];
  for (let w = 0; w < weeks; w++) {
    const weightKg = Math.round((startWeight - w * 0.3 + (Math.random() - 0.5)) * 10) / 10;
    const bmi = calculateBMI(weightKg, user.heightCm);
    records.push({
      user: user._id,
      weightKg,
      heightCm: user.heightCm,
      bmi,
      category: classifyBMI(bmi),
      bodyFatEstimate: estimateBodyFat(bmi, user.age, user.gender),
      recordedAt: new Date(Date.now() - (weeks - w) * 7 * 24 * 60 * 60 * 1000),
    });
  }
  await BMIRecord.insertMany(records);

  console.log("Seeded demo user: demo@biotwin.app / password123");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
