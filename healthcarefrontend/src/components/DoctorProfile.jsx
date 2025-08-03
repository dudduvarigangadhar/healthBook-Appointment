import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchDoctorById } from "../api.js";
import BookingForm from "./BookingForm.jsx";

export default function DoctorProfile() {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const d = await fetchDoctorById(id);
        setDoctor(d);
        setError("");
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!doctor) return null;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={doctor.profileImage} alt={doctor.name} className="profile-large" />
        <div className="details">
          <h2>{doctor.name}</h2>
          <p className="specialization">{doctor.specialization}</p>
          <p>{doctor.bio}</p>
          <p>
            <strong>Available Slots:</strong>{" "}
            {doctor.availability.length > 0 ? (
              <span>{doctor.availability.length} upcoming</span>
            ) : (
              <span className="unavailable">Fully Booked</span>
            )}
          </p>
        </div>
      </div>
      <div className="booking-section">
        <h3>Book Appointment</h3>
        {doctor.availability.length === 0 ? (
          <p>No slots available right now. </p>
        ) : (
          <BookingForm doctor={doctor} />
        )}
      </div>
    </div>
  );
}
