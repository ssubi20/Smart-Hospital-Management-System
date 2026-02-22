const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  bp: Number,
  sugar: Number,
  symptoms: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Export the model correctly
const Patient = mongoose.model("Patient", patientSchema);
module.exports = Patient;
