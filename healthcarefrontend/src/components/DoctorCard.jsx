import React from "react";
import { Link } from "react-router-dom";

export default function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <img
        src={doctor.profileImage}
        alt={doctor.name}
        className="profile-img"
        loading="lazy"
      />
      <div className="doctor-info">
        <h3>{doctor.name}</h3>
        <p className="specialization">{doctor.specialization}</p>
        <p className={`availability ${doctor.isAvailable ? "available" : "unavailable"}`}>
          {doctor.isAvailable ? "Available" : "No upcoming slots"}
        </p>
        <Link to={`/doctor/${doctor.id}`} className="btn small">
          View Profile
        </Link>
      </div>
    </div>
  );
}
