const { calculateBMI, classifyBMI } = require("./bmiCalculator");

/**
 * Ordinary least-squares linear regression.
 * x = index (weeks since first record), y = weightKg
 * Returns slope (kg/week) and intercept.
 */
function linearRegression(points) {
  const n = points.length;
  if (n < 2) return { slope: 0, intercept: points[0]?.y || 0 };

  const sumX = points.reduce((s, p) => s + p.x, 0);
  const sumY = points.reduce((s, p) => s + p.y, 0);
  const sumXY = points.reduce((s, p) => s + p.x * p.y, 0);
  const sumXX = points.reduce((s, p) => s + p.x * p.x, 0);

  const denom = n * sumXX - sumX * sumX;
  const slope = denom === 0 ? 0 : (n * sumXY - sumX * sumY) / denom;
  const intercept = (sumY - slope * sumX) / n;

  return { slope, intercept };
}

/**
 * Builds weekly weight data points from BMI records (sorted ascending by date).
 */
function toWeeklyPoints(records) {
  if (records.length === 0) return [];
  const firstDate = new Date(records[0].recordedAt).getTime();
  return records.map((r) => ({
    x: (new Date(r.recordedAt).getTime() - firstDate) / (1000 * 60 * 60 * 24 * 7),
    y: r.weightKg,
  }));
}

/**
 * Projects weight/BMI forward `weeksAhead` weeks using the trend line.
 */
function projectForward(records, heightCm, weeksAhead = 12) {
  const points = toWeeklyPoints(records);
  const { slope, intercept } = linearRegression(points);
  const lastX = points.length ? points[points.length - 1].x : 0;

  const projection = [];
  for (let w = 1; w <= weeksAhead; w++) {
    const projectedWeight = intercept + slope * (lastX + w);
    const projectedBmi = calculateBMI(projectedWeight, heightCm);
    projection.push({
      week: w,
      projectedWeightKg: Math.round(projectedWeight * 10) / 10,
      projectedBmi,
    });
  }
  return { slope: Math.round(slope * 100) / 100, projection };
}

/**
 * Composite 0-100 risk score based on current BMI category, trend direction,
 * and activity level. Higher = more urgent need for intervention.
 */
function computeRiskScore(bmi, trendSlopePerWeek, activityLevel) {
  let score = 0;

  if (bmi < 18.5) score += 35;
  else if (bmi < 25) score += 5;
  else if (bmi < 30) score += 45;
  else score += 70;

  // Rising weight trend adds risk, falling trend (toward normal) reduces it slightly
  score += Math.max(-10, Math.min(20, trendSlopePerWeek * 15));

  const activityAdjust = {
    sedentary: 10,
    light: 5,
    moderate: 0,
    active: -5,
    very_active: -10,
  };
  score += activityAdjust[activityLevel] ?? 0;

  return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Generates plain-language prevention recommendations from the twin state.
 */
function generateRecommendations(category, trendSlopePerWeek, activityLevel) {
  const tips = [];

  if (category === "obese" || category === "overweight") {
    tips.push("Prioritize a modest calorie deficit (300-500 kcal/day) built from whole foods.");
    tips.push("Add 150 minutes/week of moderate cardio (brisk walking, cycling, swimming).");
  } else if (category === "underweight") {
    tips.push("Increase calorie-dense, nutrient-rich foods across 3 meals + 2 snacks daily.");
    tips.push("Incorporate resistance training to build lean mass rather than fat.");
  } else {
    tips.push("Maintain current habits; focus on consistency over intensity.");
  }

  if (trendSlopePerWeek > 0.15) {
    tips.push("Your projected trend is rising — consider a food log for the next 2 weeks.");
  } else if (trendSlopePerWeek < -0.15) {
    tips.push("Your projected trend is dropping fast — confirm this pace is sustainable and healthy.");
  }

  if (activityLevel === "sedentary") {
    tips.push("Start with short daily movement breaks (5-10 min) to build an activity habit.");
  }

  tips.push("Sleep 7-9 hours nightly — poor sleep is strongly linked to weight regain.");

  return tips;
}

module.exports = {
  linearRegression,
  toWeeklyPoints,
  projectForward,
  computeRiskScore,
  generateRecommendations,
};
