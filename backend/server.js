const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect MongoDB first
console.log("MONGO_URL VALUE:", process.env.MONGO_URL);

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected");

    // Mount API routes FIRST (before static/fallback routes)
    app.use("/api/patients", require("./routes/patientRoutes"));

    // Serve static files from public folder (React frontend)
    app.use(express.static(path.join(__dirname, "public")));

    // Serve React app for all non-API, non-static routes (client-side routing)
    app.use((req, res) => {
      res.sendFile(path.join(__dirname, "public", "index.html"));
    });

    app.listen(5000, () => {
      console.log("Server running on port 5000");
      console.log("Frontend available at http://localhost:5000");
    });
  })
  .catch(err => {
    console.error("MongoDB connection failed:", err);
    process.exit(1);
  });
