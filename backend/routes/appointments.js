const express = require("express");
const { body, validationResult } = require("express-validator");
const { appointments, doctors } = require("../data.js");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

router.post(
  "/",
  [
    body("doctorId").notEmpty().withMessage("doctorId required"),
    body("patientName").trim().isLength({ min: 2 }).withMessage("Name too short"),
    body("email").isEmail().withMessage("Valid email required"),
    body("datetime").custom(value => {
      if (!value) throw new Error("datetime required");
      const d = new Date(value);
      if (isNaN(d)) throw new Error("Invalid datetime");
      if (d < new Date()) throw new Error("Cannot book past times");
      return true;
    })
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { doctorId, patientName, email, datetime } = req.body;
    const doctor = doctors.find(d => d.id === doctorId);
    if (!doctor)
      return res.status(400).json({ error: "Doctor does not exist" });

    const slotIndex = doctor.availability.findIndex(dt => dt === datetime);
    if (slotIndex === -1)
      return res
        .status(400)
        .json({ error: "Selected slot not available for this doctor" });

    const conflict = appointments.find(
      a => a.doctorId === doctorId && a.datetime === datetime
    );
    if (conflict)
      return res
        .status(409)
        .json({ error: "This slot has already been booked" });

    const appointment = {
      id: uuidv4(),
      doctorId,
      patientName,
      email,
      datetime,
      createdAt: new Date().toISOString()
    };
    appointments.push(appointment);

    doctor.availability.splice(slotIndex, 1);

    res.json({
      message: "Appointment booked successfully",
      appointment
    });
  }
);

module.exports = router;
