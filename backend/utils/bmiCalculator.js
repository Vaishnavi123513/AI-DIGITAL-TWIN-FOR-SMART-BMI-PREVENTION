/**
 * Calculates BMI given weight (kg) and height (cm).
 */
function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

/**
 * Classifies BMI into standard WHO categories.
 */
function classifyBMI(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
}

/**
 * Rough estimate of body fat percentage using the BMI-based method
 * (Deurenberg formula) - for demo/illustrative purposes only, not medical advice.
 */
function estimateBodyFat(bmi, age, gender) {
  const genderFactor = gender === "male" ? 1 : gender === "female" ? 0 : 0.5;
  const bodyFat = 1.2 * bmi + 0.23 * (age || 25) - 10.8 * genderFactor - 5.4;
  return Math.max(0, Math.round(bodyFat * 10) / 10);
}

module.exports = { calculateBMI, classifyBMI, estimateBodyFat };
