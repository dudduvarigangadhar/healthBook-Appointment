import React, { useEffect, useState } from "react";
import { fetchDoctors } from "../api.js";
import DoctorCard from "./DoctorCard.jsx";
import SearchBar from "./SearchBar.jsx";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async term => {
    try {
      setLoading(true);
      const data = await fetchDoctors(term);
      console.log("data :",data)
      setDoctors(data);
      setError("");
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load("");
  }, []);

  useEffect(() => {
    const id = setTimeout(() => {
      load(search);
    }, 300); // debounce
    return () => clearTimeout(id);
  }, [search]);

  return (
    <div>
        <div className="display-view">
            <div>
                <p className="main-heading">Book Appointment With Trusted Doctors</p>
                <div className="main-des-container">
                    <img src="https://res.cloudinary.com/diqwk5cdp/image/upload/v1754136618/group_profiles_yf06aw.png" alt="group-profile" />
                    <p className="main-description">Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free</p>
                </div>
            </div>
           
           
        </div>
      <h1>Find a Doctor</h1>
      <SearchBar value={search} onChange={setSearch} />
      {loading && <p>Loading doctors...</p>}
      {error && <p className="error">{error}</p>}
      {doctors.length === 0 && !loading && <p>No doctors found.</p>}
      <div className="grid">
        {doctors.map(doc => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
}
