import React, { useState } from "react";
import { bookAppointment } from "../api.js";

export default function BookingForm({ doctor }) {
  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [datetime, setDatetime] = useState(doctor.availability[0] || "");
  const [status, setStatus] = useState(null); // success / error
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    if (patientName.trim().length < 2) {
      setMessage("Name must be at least 2 characters."); return false;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setMessage("Enter a valid email."); return false;
    }
    if (!datetime) {
      setMessage("Select a date/time."); return false;
    }
    return true;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validate()) {
      setStatus("error");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        doctorId: doctor.id,
        patientName,
        email,
        datetime
      };
      const res = await bookAppointment(payload);
      setStatus("success");
      setMessage("Appointment confirmed for " + new Date(datetime).toLocaleString());
    } catch (err) {
      setStatus("error");
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      {status && <div className={`alert ${status}`}>{message}</div>}
      <div className="form-group">
        <label>Patient Name</label>
        <input
          type="text"
          value={patientName}
          onChange={e => setPatientName(e.target.value)}
          required
          placeholder="Your full name"
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
        />
      </div>
      <div className="form-group">
        <label>Select Slot</label>
        <select value={datetime} onChange={e => setDatetime(e.target.value)} required>
          {doctor.availability.map(slot => (
            <option key={slot} value={slot}>
              {new Date(slot).toLocaleString()}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? "Booking..." : "Book Appointment"}
      </button>
    </form>
  );
}
