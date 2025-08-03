const express = require("express");
const { doctors } = require("../data.js");

const router = express.Router();

// GET /doctors?search=cardio
router.get("/", (req, res) => {
  const q = (req.query.search || "").toLowerCase();
  let filtered = doctors;
  if (q) {
    filtered = doctors.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.specialization.toLowerCase().includes(q)
    );
  }
  const now = new Date();
  const withStatus = filtered.map(d => {
    const hasFuture = d.availability.some(dt => new Date(dt) > now);
    return {
      ...d,
      isAvailable: hasFuture
    };
  });
  res.json(withStatus);
});

router.get("/:id", (req, res) => {
  const doc = doctors.find(d => d.id === req.params.id);
  if (!doc) return res.status(404).json({ error: "Doctor not found" });
  res.json(doc);
});

module.exports = router;
