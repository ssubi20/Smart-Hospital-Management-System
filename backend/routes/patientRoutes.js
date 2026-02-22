const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");  // Import model

// Diagnostic log to confirm what is being imported
console.log("Imported Patient model:", Patient);

// Risk calculation
function calculateRisk(age, bp, sugar, symptoms) {
  let score = 0;
  if (age > 60) score += 20;
  if (bp > 140) score += 20;
  if (sugar > 200) score += 20;
  if (symptoms && symptoms.toLowerCase().includes("chest pain")) score += 30;
  if (symptoms && symptoms.toLowerCase().includes("fever")) score += 10;
  return score;
}

// Priority logic
function getPriority(score) {
  if (score >= 80) return "Critical";
  if (score >= 50) return "High";
  if (score >= 20) return "Medium";
  return "Low";
}

// Helper function to add calculated fields to patient object
function attachRiskAndPriority(patient) {
  const patientObj = patient.toObject ? patient.toObject() : patient;
  const riskScore = calculateRisk(patientObj.age, patientObj.bp, patientObj.sugar, patientObj.symptoms);
  return {
    ...patientObj,
    riskScore,
    priority: getPriority(riskScore)
  };
}

// Add patient
router.post("/add", async (req, res) => {
  try {
    console.log("POST /add received with body:", req.body);
    const { name, age, bp, sugar, symptoms } = req.body;

    const patient = new Patient({
      name,
      age,
      bp,
      sugar,
      symptoms
    });

    await patient.save();
    console.log("Patient saved:", patient);
    
    // Return with calculated risk and priority
    const patientWithRisk = attachRiskAndPriority(patient);
    res.json(patientWithRisk);
  } catch (error) {
    console.error("Error adding patient:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get all patients sorted by dynamic risk
router.get("/", async (req, res) => {
  try {
    const patients = await Patient.find();
    
    // Calculate risk for each patient dynamically and sort
    const patientsWithRisk = patients.map(attachRiskAndPriority);
    
    // Sort by calculated risk score (descending)
    patientsWithRisk.sort((a, b) => b.riskScore - a.riskScore);
    
    res.json(patientsWithRisk);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single patient by ID
router.get("/:id", async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    const patientWithRisk = attachRiskAndPriority(patient);
    res.json(patientWithRisk);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update patient (doctor updates health metrics)
router.put("/:id", async (req, res) => {
  try {
    const { name, age, bp, sugar, symptoms } = req.body;
    
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      {
        name,
        age,
        bp,
        sugar,
        symptoms,
        updatedAt: new Date()
      },
      { new: true }
    );
    
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    
    console.log("Patient updated:", patient);
    
    // Return with recalculated risk and priority
    const patientWithRisk = attachRiskAndPriority(patient);
    res.json(patientWithRisk);
  } catch (error) {
    console.error("Error updating patient:", error);
    res.status(500).json({ error: error.message });
  }
});

// Delete patient
router.delete("/:id", async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) {
      return res.status(404).json({ error: "Patient not found" });
    }
    res.json({ message: "Patient deleted successfully", patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
