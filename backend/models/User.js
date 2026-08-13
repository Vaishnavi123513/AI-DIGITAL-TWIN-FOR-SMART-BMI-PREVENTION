const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    age: { type: Number, min: 5, max: 120 },
    gender: { type: String, enum: ["male", "female", "other"], default: "other" },
    heightCm: { type: Number, min: 50, max: 260 },
    activityLevel: {
      type: String,
      enum: ["sedentary", "light", "moderate", "active", "very_active"],
      default: "moderate",
    },
    goalWeightKg: { type: Number },
  },
  { timestamps: true }
);

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

UserSchema.methods.toSafeObject = function () {
  const { _id, name, email, age, gender, heightCm, activityLevel, goalWeightKg } = this;
  return { id: _id, name, email, age, gender, heightCm, activityLevel, goalWeightKg };
};

module.exports = mongoose.model("User", UserSchema);
