import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Sarkari Sahayak Backend Running");
});
app.post("/api/check-eligibility", (req, res) => {
  const { age, income, category, occupation } = req.body;

  let eligibleSchemes = [];

  // Example rules
  if (age < 25 && income < 300000) {
    eligibleSchemes.push("Youth Scholarship Scheme");
  }

  if (category === "SC" || category === "ST") {
    eligibleSchemes.push("Social Welfare Scheme");
  }

  if (occupation === "Farmer") {
    eligibleSchemes.push("Farmer Support Scheme");
  }

  res.json(eligibleSchemes);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
